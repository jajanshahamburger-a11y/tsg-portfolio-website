"use client";

import dynamic from "next/dynamic";
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { forceManyBody, forceCollide } from "d3-force-3d";
import { renderNodeCanvas } from "./render/NodeRenderer";
import { graphPhysics, GraphPhysicsConfig } from "@/app/lib/graphPhysics";
import type { GraphNode, GraphLink } from "@/app/lib/definitions";

const ForceGraph2D = dynamic(() => import("react-force-graph-2d"), {
  ssr: false,
}) as any;

type GraphViewProps = {
  data: { nodes: GraphNode[]; links: GraphLink[] };
  focusedNodeId: string | null;
  onFocus: (nodeId: string | null) => void;
  onSelect: (nodeId: string) => void;
  onDragEnd?: () => void;
  linkDistance?: (link: GraphLink) => number;
  onImageLoad?: () => void;
  onEngineStop?: () => void;
  onWarmupComplete?: () => void;
  version?: number;
  physics?: GraphPhysicsConfig;
};

const GraphView = forwardRef<any, GraphViewProps>(({
  data,
  focusedNodeId,
  onFocus,
  onSelect,
  onDragEnd,
  linkDistance,
  onImageLoad,
  onEngineStop,
  onWarmupComplete,
  version,
  physics,
}, ref) => {
  const fgRef = useRef<any>(null);
  
  useImperativeHandle(ref, () => fgRef.current);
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
  const warmupTicksRef = useRef<number>(0);
  const warmupCompleteRef = useRef<boolean>(false);

  // Configure forces when graph is ready
  useEffect(() => {
    if (!fgRef.current) return;
    
    const cfg = physics ?? graphPhysics;
    
    // Charge force (repulsion)
    const chargeForce: any = forceManyBody().strength(cfg.chargeStrength);
    if (typeof chargeForce.distanceMax === "function") {
      try {
        chargeForce.distanceMax(cfg.linkDistanceHeadwaters);
      } catch {}
    }
    fgRef.current.d3Force("charge", chargeForce);
    
    // Collision force
    fgRef.current.d3Force(
      "collide",
      forceCollide((node: any) => {
        const n: any = node;
        const base = typeof n.radius === "number" ? n.radius : 14;
        const pad = cfg.collisionPadding;
        return base + pad;
      })
    );
    
    // Center force
    const centerForce = fgRef.current.d3Force("center");
    if (centerForce && typeof centerForce.strength === "function") {
      centerForce.strength(cfg.centerForceStrength);
    }
    
    // Link force
    const linkForce = fgRef.current.d3Force("link");
    if (linkForce && typeof linkForce.strength === "function") {
      linkForce.strength(cfg.linkStrength);
    }
    
    // Velocity decay
    if (fgRef.current.d3VelocityDecay) {
      fgRef.current.d3VelocityDecay(cfg.velocityDecay);
    }
    
    // Alpha parameters
    if (fgRef.current.d3AlphaMin) {
      fgRef.current.d3AlphaMin(0.001);
    }
    if (fgRef.current.d3AlphaDecay) {
      fgRef.current.d3AlphaDecay(1 - Math.pow(0.001, 1 / 300));
    }
    
    warmupTicksRef.current = 0;
    warmupCompleteRef.current = false;
    
    fgRef.current.d3ReheatSimulation?.();
  }, [version, physics]);

  // Warmup with timeout-based tracking
  useEffect(() => {
    if (!fgRef.current || warmupCompleteRef.current) return;
    const cfg = physics ?? graphPhysics;
    
    // Use setTimeout as reliable warmup mechanism
    // Each tick is roughly 16-20ms, so warmupTicks * 20ms is a good estimate
    const warmupDuration = (cfg.warmupTicks * 20); // ~6 seconds for 300 ticks
    
    const timer = setTimeout(() => {
      if (!warmupCompleteRef.current) {
        warmupCompleteRef.current = true;
        onWarmupComplete?.();
      }
    }, warmupDuration);
    
    return () => {
      clearTimeout(timer);
    };
  }, [onWarmupComplete, physics?.warmupTicks, version]);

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
        d3AlphaDecay={0.02}
        d3VelocityDecay={(physics ?? graphPhysics).velocityDecay}
        cooldownTicks={(physics ?? graphPhysics).cooldownTicks}
        warmupTicks={(physics ?? graphPhysics).warmupTicks}
        enableNodeDrag={true}
        enableZoomInteraction={true}
        enablePanInteraction={true}
        nodeLabel={() => ""}
        onEngineStart={() => {
          // Configure forces immediately when simulation starts
          if (!fgRef.current) return;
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
              return base + cfg.collisionPadding;
            })
          );
          
          const centerForce = fgRef.current.d3Force("center");
          if (centerForce && typeof centerForce.strength === "function") {
            centerForce.strength(cfg.centerForceStrength);
          }
          
          const linkForce = fgRef.current.d3Force("link");
          if (linkForce && typeof linkForce.strength === "function") {
            linkForce.strength(cfg.linkStrength);
          }
        }}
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
});

GraphView.displayName = "GraphView";

export default GraphView;
