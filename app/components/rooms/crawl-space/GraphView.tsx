"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { forceManyBody, forceCollide } from "d3-force-3d";
import { renderNodeCanvas } from "./render/NodeRenderer";

const ForceGraph2D = dynamic(() => import("react-force-graph-2d"), {
  ssr: false,
}) as any;

type GraphViewProps = {
  data: { nodes: any[]; links: any[] };
  focusedNodeId: string | null;
  onFocus: (nodeId: string | null) => void;
  onSelect: (nodeId: string) => void;
  onDragEnd?: () => void;
  linkDistance?: (link: any) => number;
  onImageLoad?: () => void;
  onEngineStop?: () => void;
};

export default function GraphView({
  data,
  focusedNodeId,
  onFocus,
  onSelect,
  onDragEnd,
  linkDistance,
  onImageLoad,
  onEngineStop,
}: GraphViewProps) {
  const fgRef = useRef<any>(null);
  const imgCacheRef = useRef<Map<string, HTMLImageElement>>(new Map());

  useEffect(() => {
    if (!fgRef.current) return;
    (window as any).__fg = fgRef.current;

    fgRef.current.d3Force("charge", forceManyBody().strength(-400));
    fgRef.current.d3Force(
      "collide",
      forceCollide((node: any) => {
        const hasThumb = !!node.thumbnailSrc;
        const isHeadwaters = !!node.headwaters;
        const rBase = hasThumb ? 18 : 10;
        const r = isHeadwaters ? rBase + 10 : rBase;
        return r + 10;
      })
    );
  }, [data]);

  const getFuturaFamily = () => {
    if (typeof window === "undefined") return "sans-serif";
    const val = getComputedStyle(document.body).getPropertyValue(
      "--font-futura-simplex-light"
    );
    return (val && val.trim()) || "sans-serif";
  };

  return (
    <ForceGraph2D
      ref={fgRef}
      graphData={data}
      backgroundColor="#000000"
      nodeRelSize={10}
      nodeColor={() => "#000000"}
      linkColor={() => "#d4d4d4"}
      linkDirectionalParticles={0}
      linkDistance={linkDistance}
      onEngineStop={onEngineStop}
      nodeCanvasObjectMode={() => "replace"}
      nodeCanvasObject={(
        node: any,
        ctx: CanvasRenderingContext2D,
        globalScale: number
      ) =>
        renderNodeCanvas({
          node,
          ctx,
          globalScale,
          focusedNodeId,
          getFuturaFamily,
          onImageLoad: () => onImageLoad?.(),
          imgCache: imgCacheRef.current,
        })
      }
      onNodeDragEnd={onDragEnd}
      onNodeHover={(node: any) => onFocus(node?.id ?? null)}
      onNodeClick={(node: any) => onSelect(node.id)}
      width={typeof window !== "undefined" ? window.innerWidth : undefined}
      height={typeof window !== "undefined" ? window.innerHeight : undefined}
    />
  );
}
