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

const LS_KEY = "crawl-space-node-positions";

type Pos = Record<string, { x: number; y: number }>;

enum PersistEvent {
  DragEnd = "DragEnd",
  Manual = "Manual",
}

export default function Page() {
  const [graph, setGraph] = useState<CrawlSpaceGraph>({ nodes: [], edges: [] });
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [focusedNodeId, setFocusedNodeId] = useState<string | null>(null);
  const [graphVersion, setGraphVersion] = useState(0);
  // Removed imgVersion to avoid graphData rebuilds on image load
  const [veilVisible, setVeilVisible] = useState(true);
  const [engineReady, setEngineReady] = useState(false);
  const [thumbsLoaded, setThumbsLoaded] = useState(0);
  const dataRef = useRef<{ nodes: any[]; links: any[] }>({
    nodes: [],
    links: [],
  });
  const mountTsRef = useRef<number>(Date.now());
  const footstepsAudioRef = useRef<HTMLAudioElement | null>(null);
  const [shouldPlayFootsteps, setShouldPlayFootsteps] = useState(false);
  const previousVeilVisibleRef = useRef(true);

  const stopFootsteps = useCallback(() => {
    const audio = footstepsAudioRef.current;
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
    audio.volume = 0;
  }, []);

  useEffect(() => {
    const audio = new Audio(CRAWL_SPACE_AUDIO.footsteps);
    audio.preload = "auto";
    audio.volume = 0;
    footstepsAudioRef.current = audio;

    return () => {
      stopFootsteps();
      footstepsAudioRef.current = null;
    };
  }, [stopFootsteps]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const flag = sessionStorage.getItem(CRAWL_SPACE_SESSION_KEYS.enterFlag);
    if (flag) {
      sessionStorage.removeItem(CRAWL_SPACE_SESSION_KEYS.enterFlag);
      setShouldPlayFootsteps(true);
    }
  }, []);

  useEffect(() => {
    if (!shouldPlayFootsteps) return;
    const audio = footstepsAudioRef.current;
    if (!audio) return;
    stopFootsteps();
    audio.currentTime = 0;
    audio.volume = 0.75;
    void audio.play().catch(() => {});
  }, [shouldPlayFootsteps, stopFootsteps]);

  useEffect(() => {
    if (!shouldPlayFootsteps) {
      previousVeilVisibleRef.current = veilVisible;
      return;
    }

    const wasVeilVisible = previousVeilVisibleRef.current;
    if (wasVeilVisible && !veilVisible) {
      stopFootsteps();
      setShouldPlayFootsteps(false);
    }

    previousVeilVisibleRef.current = veilVisible;
  }, [shouldPlayFootsteps, stopFootsteps, veilVisible]);

  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      const errs = validateCrawlSpaceGraph(crawlSpace);
      if (errs.length)
        console.warn(
          "Crawl Space manifest validation errors:\n" + errs.join("\n")
        );
    }
    let persisted: Pos = {};
    try {
      persisted = JSON.parse(localStorage.getItem(LS_KEY) || "{}") as Pos;
    } catch {}
    const seeded = crawlSpace.nodes.map((n) => {
      const p = persisted[n.id] ?? n.initialPos;
      return p ? ({ ...n, initialPos: p } as typeof n) : n;
    });
    setGraph({ nodes: seeded, edges: crawlSpace.edges });
  }, []);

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
      };
    });
    // If ordering is not visually required, skip sorting to reduce work
    const nodes = mapped; // .sort((a, b) => (a.headwaters ? 1 : 0) - (b.headwaters ? 1 : 0));
    const links = graph.edges.map((e) => ({ source: e.from, target: e.to }));
    return { nodes, links } as any;
  }, [graph]);

  useEffect(() => {
    dataRef.current = data as any;
  }, [data]);

  const handleCenterOn = (nodeId: string) => {
    const obj = dataRef.current.nodes.find((n: any) => n.id === nodeId);
    if (!obj) return;
    const fg = (window as any).__fg as any;
    if (fg && fg.centerAt) {
      fg.centerAt(obj.x, obj.y, 800);
      fg.zoom(2, 800);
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
    } catch {}
  };
  const schedulePersist = () => {
    if (persistTimer.current) window.clearTimeout(persistTimer.current);
    persistTimer.current = window.setTimeout(persistPositions, 500);
  };

  const onNodeImageLoad = () => {
    setThumbsLoaded((prev) => {
      const next = prev + 1;
      const elapsed = Date.now() - mountTsRef.current;
      if (engineReady && (next > 0 || elapsed > 1200) && veilVisible)
        setTimeout(() => setVeilVisible(false), 100);
      return next;
    });
  };

  const pendingFitRef = useRef(false);
  const onEngineStop = () => {
    setEngineReady(true);
    const elapsed = Date.now() - mountTsRef.current;
    if ((thumbsLoaded > 0 || elapsed > 1200) && veilVisible)
      setTimeout(() => setVeilVisible(false), 200);
    if (pendingFitRef.current) {
      const fg = (window as any).__fg as any;
      if (fg?.zoomToFit) fg.zoomToFit(800, 80);
      pendingFitRef.current = false;
    }
  };

  const resetView = () => {
    try {
      localStorage.removeItem(LS_KEY);
    } catch {}
    // Reset positions back to initial manifest state
    setGraph({
      nodes: crawlSpace.nodes.map((n: any) => ({ ...n })),
      edges: crawlSpace.edges,
    });
    setFocusedNodeId(null);
    setSelectedNodeId(null);
    // Bump version to force remount of ForceGraph for a clean camera/engine reset
    setGraphVersion((v) => v + 1);
    // Defer fit until engine stops after layout expands
    pendingFitRef.current = true;
  };

  const findTitle = (id: string) =>
    graph.nodes.find((n) => n.id === id)?.title ?? id;

  return (
    <div className="relative w-screen h-screen bg-black text-white">
      <Controls onReset={resetView} />

      <GraphView
        data={data}
        focusedNodeId={focusedNodeId}
        onFocus={setFocusedNodeId}
        onSelect={setSelectedNodeId as any}
        onDragEnd={schedulePersist}
        onImageLoad={onNodeImageLoad}
        onEngineStop={onEngineStop}
        version={graphVersion}
        physics={graphPhysics}
        linkDistance={(link: any) =>
          (link?.source as any)?.headwaters || (link?.target as any)?.headwaters
            ? graphPhysics.linkDistanceHeadwaters
            : graphPhysics.linkDistanceDefault
        }
      />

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
