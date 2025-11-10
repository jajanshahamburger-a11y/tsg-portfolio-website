"use client";

import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import type { CrawlSpaceGraph } from "@/app/lib/definitions";
import { crawlSpace } from "@/app/lib/content/crawl-space";
import { validateCrawlSpaceGraph } from "@/app/lib/utils";
import CrawlBlockRenderer from "@/app/components/rooms/crawl-space/CrawlBlockRenderer";
import Controls from "@/app/components/rooms/crawl-space/Controls";
import GraphView from "@/app/components/rooms/crawl-space/GraphView";
import ConnectionsModal from "@/app/components/rooms/crawl-space/ConnectionsModal";
import { graphPhysics } from "@/app/lib/graphPhysics";
import { CRAWL_SPACE_AUDIO, CRAWL_SPACE_SESSION_KEYS } from "@/app/lib/audio";
import {
  calculateInitialPositions,
  type PositionMap,
  type ClusterInfo,
} from "@/app/lib/graphPhysicsUtils";

const LS_KEY = "crawl-space-node-positions";
const LS_CLUSTER_KEY = "crawl-space-clusters";
const LS_VERSION_KEY = "crawl-space-layout-version";
const LAYOUT_VERSION = "2"; // Increment when physics changes significantly

type Pos = Record<string, { x: number; y: number }>;

enum PersistEvent {
  DragEnd = "DragEnd",
  Manual = "Manual",
}

export default function Page() {
  const [graph, setGraph] = useState<CrawlSpaceGraph>({ nodes: [], edges: [] });
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [focusedNodeId, setFocusedNodeId] = useState<string | null>(null);
  const [graphVersion, setGraphVersion] = useState(1); // Start at 1 to prevent empty mount
  const [veilVisible, setVeilVisible] = useState(true);
  const [engineReady, setEngineReady] = useState(false);
  const [warmupComplete, setWarmupComplete] = useState(false);
  const [thumbsLoaded, setThumbsLoaded] = useState(0);
  const mountTsRef = useRef<number>(Date.now());
  const footstepsAudioRef = useRef<HTMLAudioElement | null>(null);
  const fgRef = useRef<any>(null);
  const dataRef = useRef<{ nodes: any[]; links: any[] }>({ nodes: [], links: [] });
  const clusterInfoRef = useRef<Map<string, ClusterInfo>>(new Map());

  // Initialize graph with fresh layout
  const initializeGraph = useCallback((forceFresh: boolean = false) => {
    // Load saved positions only if version matches
    let savedPositions: PositionMap | null = null;
    if (!forceFresh) {
      try {
        const savedVersion = localStorage.getItem(LS_VERSION_KEY);
        if (savedVersion === LAYOUT_VERSION) {
          const saved = localStorage.getItem(LS_KEY);
          if (saved) {
            savedPositions = JSON.parse(saved) as PositionMap;
          }
        } else {
          // Version mismatch - clear old data
          localStorage.removeItem(LS_KEY);
          localStorage.removeItem(LS_CLUSTER_KEY);
          localStorage.removeItem(LS_VERSION_KEY);
        }
      } catch {}
    }
    
    // Calculate optimal positions
    const { positions, clusterMap, clusterInfo } = calculateInitialPositions(
      crawlSpace,
      savedPositions,
      {
        clusterSeparation: graphPhysics.clusterSeparation,
        gridSpacing: graphPhysics.gridSpacing,
        gridJitter: graphPhysics.gridJitter,
        minNodeDistance: graphPhysics.minNodeDistance,
      }
    );
    
    clusterInfoRef.current = clusterInfo;
    
    // Apply positions and cluster data to nodes
    const seeded = crawlSpace.nodes.map((n) => {
      const pos = positions[n.id];
      const clusterId = clusterMap.get(n.id);
      const cluster = clusterId ? clusterInfo.get(clusterId) : undefined;
      
      return {
        ...n,
        initialPos: pos || n.initialPos,
        clusterId,
        clusterCenterX: cluster?.centerX,
        clusterCenterY: cluster?.centerY,
      };
    });
    
    setGraph({ nodes: seeded, edges: crawlSpace.edges });
    setGraphVersion((v) => v + 1);
  }, []);

  // Audio setup and playback
  useEffect(() => {
    const audio = new Audio(CRAWL_SPACE_AUDIO.footsteps);
    audio.preload = "auto";
    audio.volume = 0;
    footstepsAudioRef.current = audio;

    // Check for entry flag and play if present
    const flag = sessionStorage.getItem(CRAWL_SPACE_SESSION_KEYS.enterFlag);
    if (flag) {
      sessionStorage.removeItem(CRAWL_SPACE_SESSION_KEYS.enterFlag);
      audio.volume = 0.75;
      void audio.play().catch(() => {});
    }

    return () => {
      audio.pause();
      footstepsAudioRef.current = null;
    };
  }, []);

  // Stop audio when veil fades
  useEffect(() => {
    if (!veilVisible && footstepsAudioRef.current) {
      footstepsAudioRef.current.pause();
    }
  }, [veilVisible]);

  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      const errs = validateCrawlSpaceGraph(crawlSpace);
      if (errs.length)
        console.warn(
          "Crawl Space manifest validation errors:\n" + errs.join("\n")
        );
    }
    
    // Initialize graph on mount - force fresh to avoid any cached issues
    initializeGraph(true);
  }, [initializeGraph]);

  const data = useMemo(() => {
    const sizeToRadius: Record<string, number> = { sm: 10, md: 14, lg: 18 };
    const mapped = graph.nodes.map((n: any) => {
      const isHeadwaters = !!n.headwaters;
      const base = sizeToRadius[n.size ?? "md"] ?? sizeToRadius.md;
      const r = isHeadwaters ? 28 : base;
      return {
        id: n.id,
        name: n.title ?? n.id,
        x: n.initialPos?.x,
        y: n.initialPos?.y,
        thumbnailSrc: n.thumbnailSrc,
        headwaters: n.headwaters,
        blocks: n.blocks,
        icon: (n as any).icon,
        radius: r,
        clusterId: n.clusterId,
        clusterCenterX: n.clusterCenterX,
        clusterCenterY: n.clusterCenterY,
      };
    });
    const nodes = mapped;
    const links = graph.edges.map((e) => ({ source: e.from, target: e.to }));
    return { nodes, links } as any;
  }, [graph]);

  // Keep dataRef in sync for callbacks that need stable access to node positions
  useEffect(() => {
    dataRef.current = data;
  }, [data]);

  const handleCenterOn = (nodeId: string) => {
    const obj = dataRef.current.nodes.find((n: any) => n.id === nodeId);
    if (!obj || !fgRef.current) return;
    if (fgRef.current.centerAt) {
      fgRef.current.centerAt(obj.x, obj.y, 800);
      fgRef.current.zoom(2, 800);
    }
  };

  const persistTimer = useRef<number | null>(null);
  const persistPositions = () => {
    const nodes = dataRef.current.nodes || [];
    const map: Pos = {};
    nodes.forEach((n: any) => {
      if (typeof n.x === "number" && typeof n.y === "number")
        map[n.id] = { x: n.x, y: n.y };
    });
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(map));
      localStorage.setItem(LS_VERSION_KEY, LAYOUT_VERSION);
    } catch {}
  };
  const schedulePersist = () => {
    if (persistTimer.current) window.clearTimeout(persistTimer.current);
    persistTimer.current = window.setTimeout(persistPositions, 500);
  };

  const onNodeImageLoad = () => {
    setThumbsLoaded((prev) => prev + 1);
  };

  const pendingFitRef = useRef(false);
  const onEngineStop = () => {
    setEngineReady(true);
    if (pendingFitRef.current && fgRef.current?.zoomToFit) {
      fgRef.current.zoomToFit(800, 80);
      pendingFitRef.current = false;
    }
  };

  // Consolidated loading veil logic - wait for warmup + (images OR timeout)
  useEffect(() => {
    const elapsed = Date.now() - mountTsRef.current;
    const hasImages = thumbsLoaded > 0;
    const earlyTimeout = elapsed > 1500; // Quick fallback
    const lateTimeout = elapsed > 4000; // Force reveal after 4s
    
    // Reveal if: warmup done + (images loaded OR early timeout) OR forced late timeout
    const shouldReveal = 
      (warmupComplete && engineReady && (hasImages || earlyTimeout)) || 
      lateTimeout;

    if (shouldReveal && veilVisible) {
      setTimeout(() => setVeilVisible(false), 150);
    }
  }, [engineReady, warmupComplete, thumbsLoaded, veilVisible]);
  
  // Warmup completion callback
  const handleWarmupComplete = useCallback(() => {
    setWarmupComplete(true);
  }, []);

  const resetView = () => {
    try {
      localStorage.removeItem(LS_KEY);
      localStorage.removeItem(LS_CLUSTER_KEY);
      localStorage.removeItem(LS_VERSION_KEY);
    } catch {}
    
    // Reinitialize with fresh layout
    initializeGraph(true);
    
    setFocusedNodeId(null);
    setSelectedNodeId(null);
    setWarmupComplete(false);
    setVeilVisible(true);
    pendingFitRef.current = true;
  };

  // Trigger reset view once on initial load to ensure proper layout
  const hasTriggeredInitialReset = useRef(false);
  useEffect(() => {
    if (hasTriggeredInitialReset.current) return;
    if (graph.nodes.length === 0) return;
    
    // Small delay to ensure graph is mounted, then trigger reset
    const timer = setTimeout(() => {
      if (!hasTriggeredInitialReset.current && graph.nodes.length > 0) {
        hasTriggeredInitialReset.current = true;
        // Don't clear localStorage on initial reset - just reinitialize
        initializeGraph(true);
        setGraphVersion((v) => v + 1);
        setWarmupComplete(false);
        setVeilVisible(true);
        pendingFitRef.current = true;
      }
    }, 100);
    
    return () => clearTimeout(timer);
  }, [graph.nodes.length, initializeGraph]);

  const findTitle = (id: string) =>
    graph.nodes.find((n) => n.id === id)?.title ?? id;

  return (
    <div className="relative w-screen h-screen bg-black text-white">
      <Controls onReset={resetView} />

      {graph.nodes.length > 0 && (
        <GraphView
          ref={fgRef}
          data={data}
          focusedNodeId={focusedNodeId}
          onFocus={setFocusedNodeId}
          onSelect={setSelectedNodeId}
          onDragEnd={schedulePersist}
          onImageLoad={onNodeImageLoad}
          onEngineStop={onEngineStop}
          onWarmupComplete={handleWarmupComplete}
          version={graphVersion}
          physics={graphPhysics}
          linkDistance={(link: any) =>
            (link?.source as any)?.headwaters || (link?.target as any)?.headwaters
              ? graphPhysics.linkDistanceHeadwaters
              : graphPhysics.linkDistanceDefault
          }
        />
      )}

      {veilVisible && (
        <div className="absolute inset-0 z-30 bg-black transition-opacity duration-700 opacity-100 flex items-center justify-center">
          <div className="text-white/85 uppercase tracking-wide font-futura-triplex-regular text-sm">
            Loading…
          </div>
        </div>
      )}

      <ConnectionsModal
        open={!!selectedNodeId}
        node={graph.nodes.find((n) => n.id === selectedNodeId) ?? null}
        neighbors={graph.edges
          .filter((e) => e.from === selectedNodeId || e.to === selectedNodeId)
          .map((e) => (e.from === selectedNodeId ? e.to : e.from))}
        getTitle={findTitle}
        onFocusNode={(id) => {
          setFocusedNodeId(id);
          handleCenterOn(id);
        }}
        onClose={() => setSelectedNodeId(null)}
      />
    </div>
  );
}
