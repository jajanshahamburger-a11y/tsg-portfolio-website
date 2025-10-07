"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CrawlSpaceGraph } from "@/app/lib/definitions";
import { crawlSpace } from "@/app/lib/content/crawl-space";
import { validateCrawlSpaceGraph } from "@/app/lib/utils";
import CrawlBlockRenderer from "@/app/components/rooms/crawl-space/CrawlBlockRenderer";
import Controls from "@/app/components/rooms/crawl-space/Controls";
import GraphView from "@/app/components/rooms/crawl-space/GraphView";
import ConnectionsModal from "@/app/components/rooms/crawl-space/ConnectionsModal";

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
  const [imgVersion, setImgVersion] = useState(0);
  const [veilVisible, setVeilVisible] = useState(true);
  const [engineReady, setEngineReady] = useState(false);
  const [thumbsLoaded, setThumbsLoaded] = useState(0);
  const dataRef = useRef<{ nodes: any[]; links: any[] }>({
    nodes: [],
    links: [],
  });
  const mountTsRef = useRef<number>(Date.now());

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
    const mapped = graph.nodes.map((n: any) => ({
      id: n.id,
      name: n.title ?? n.id,
      x: n.initialPos?.x,
      y: n.initialPos?.y,
      thumbnailSrc: n.thumbnailSrc,
      headwaters: n.headwaters,
      blocks: n.blocks,
      icon: (n as any).icon,
    }));
    const nodes = mapped.sort(
      (a, b) => (a.headwaters ? 1 : 0) - (b.headwaters ? 1 : 0)
    );
    const links = graph.edges.map((e) => ({ source: e.from, target: e.to }));
    return { nodes, links };
  }, [graph, imgVersion]);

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
    setImgVersion((v) => v + 1);
    setThumbsLoaded((prev) => {
      const next = prev + 1;
      const elapsed = Date.now() - mountTsRef.current;
      if (engineReady && (next > 0 || elapsed > 1200) && veilVisible)
        setTimeout(() => setVeilVisible(false), 100);
      return next;
    });
  };

  const onEngineStop = () => {
    setEngineReady(true);
    const elapsed = Date.now() - mountTsRef.current;
    if ((thumbsLoaded > 0 || elapsed > 1200) && veilVisible)
      setTimeout(() => setVeilVisible(false), 200);
  };

  const resetView = () => {
    try {
      localStorage.removeItem(LS_KEY);
    } catch {}
    setGraph({
      nodes: crawlSpace.nodes.map((n: any) => ({ ...n })),
      edges: crawlSpace.edges,
    });
    setFocusedNodeId(null);
    // Reheat via global (exposed in GraphView)
    setTimeout(() => {
      const fg = (window as any).__fg as any;
      if (fg?.d3ReheatSimulation) fg.d3ReheatSimulation();
      if (fg?.zoomToFit) fg.zoomToFit(800, 80);
    }, 50);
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
        linkDistance={(link: any) =>
          (link?.source as any)?.headwaters || (link?.target as any)?.headwaters
            ? 300
            : 250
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
        title={findTitle(selectedNodeId ?? "")}
        nodeId={selectedNodeId ?? ""}
        edges={graph.edges}
        findTitle={findTitle}
        onSelect={(id) => {
          setSelectedNodeId(id);
          handleCenterOn(id);
        }}
        onClose={() => setSelectedNodeId(null)}
      />
    </div>
  );
}
