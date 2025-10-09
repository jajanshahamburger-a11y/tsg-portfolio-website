"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { forceManyBody, forceCollide } from "d3-force-3d";
import { renderNodeCanvas } from "./render/NodeRenderer";
import { graphPhysics } from "@/app/lib/graphPhysics";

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
  version?: number;
  physics?: {
    chargeStrength: number;
    velocityDecay: number;
    cooldownTicks: number;
    linkDistanceHeadwaters: number;
    collisionPadding?: number;
  };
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
  version,
  physics,
}: GraphViewProps) {
  const fgRef = useRef<any>(null);
  const imgCacheRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const [hovered, setHovered] = useState<{
    id: string;
    title: string;
    sx: number;
    sy: number;
  } | null>(null);
  const prevHoverIdRef = useRef<string | null>(null);
  const futuraFamilyRef = useRef<string>("sans-serif");
  const timesDuplexFamilyRef = useRef<string>("serif");

  // Configure forces; update when physics changes
  useEffect(() => {
    if (!fgRef.current) return;
    (window as any).__fg = fgRef.current;
    const cfg = physics ?? graphPhysics;
    const chargeForce: any = forceManyBody().strength(cfg.chargeStrength);
    if (typeof chargeForce.distanceMax === "function") {
      try {
        chargeForce.distanceMax(cfg.linkDistanceHeadwaters);
      } catch {}
    }
    fgRef.current.d3Force("charge", chargeForce);
    fgRef.current.d3Force(
      "collide",
      forceCollide((node: any) => {
        const n: any = node;
        const base = typeof n.radius === "number" ? n.radius : 14;
        const pad = cfg.collisionPadding ?? graphPhysics.collisionPadding ?? 10;
        return base + pad;
      })
    );
    if (fgRef.current.d3VelocityDecay)
      fgRef.current.d3VelocityDecay(cfg.velocityDecay);
    // Do not override link strength; keep defaults for a softer network
    fgRef.current.d3ReheatSimulation?.();
  }, [
    physics?.chargeStrength,
    physics?.velocityDecay,
    physics?.linkDistanceHeadwaters,
    physics?.collisionPadding,
  ]);

  // Reheat when data shape changes
  useEffect(() => {
    if (!fgRef.current) return;
    fgRef.current.d3ReheatSimulation?.();
  }, [data?.nodes?.length, data?.links?.length]);

  // Note: we avoid reapplying linkDistance on every change to keep dynamics soft

  // Cache font families once on mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const fut = getComputedStyle(document.body).getPropertyValue(
      "--font-futura-simplex-light"
    );
    const tdr = getComputedStyle(document.body).getPropertyValue(
      "--font-times-duplex-regular"
    );
    futuraFamilyRef.current = (fut && fut.trim()) || "sans-serif";
    timesDuplexFamilyRef.current = (tdr && tdr.trim()) || "serif";
  }, []);

  const getFuturaFamily = () => futuraFamilyRef.current;
  const getTimesDuplexFamily = () => timesDuplexFamilyRef.current;

  return (
    <div
      className="relative w-full h-full crawl-graph"
      style={{ cursor: "crosshair" }}
    >
      <ForceGraph2D
        key={`fg-${version ?? 0}`}
        ref={fgRef}
        graphData={data}
        backgroundColor="#000000"
        nodeRelSize={10}
        nodeColor={() => "#000000"}
        linkColor={() => "#d4d4d4"}
        linkDirectionalParticles={0}
        linkDistance={linkDistance}
        cooldownTicks={(physics ?? graphPhysics).cooldownTicks}
        nodeLabel={() => ""}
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
            onImageLoad: () => {
              onImageLoad?.();
              fgRef.current?.refresh?.();
            },
            imgCache: imgCacheRef.current,
          })
        }
        onNodeDragEnd={() => {
          onDragEnd?.();
        }}
        onNodeHover={(node: any) => {
          const nextId = node?.id ?? null;
          if (prevHoverIdRef.current === nextId) return;
          prevHoverIdRef.current = nextId;
          onFocus(nextId);
          if (node && fgRef.current?.graph2ScreenCoords) {
            const p = fgRef.current.graph2ScreenCoords(node.x, node.y);
            setHovered({
              id: node.id,
              title: node.name ?? node.id,
              sx: (p as any).x,
              sy: (p as any).y,
            });
          } else {
            setHovered(null);
          }
        }}
        onNodeClick={(node: any) => onSelect(node.id)}
        width={typeof window !== "undefined" ? window.innerWidth : undefined}
        height={typeof window !== "undefined" ? window.innerHeight : undefined}
      />

      {/* Styled tooltip */}
      {hovered && (
        <div
          className="pointer-events-none absolute z-20"
          style={{ left: hovered.sx + 12, top: hovered.sy + 12 }}
        >
          <div
            className="px-4 py-2 rounded-full"
            style={{
              background: "rgba(0,0,0)",
              border: "1px solid rgba(255,255,255)",
              color: "#fff",
              fontFamily: getTimesDuplexFamily(),
            }}
          >
            {hovered.title}
          </div>
        </div>
      )}
    </div>
  );
}
