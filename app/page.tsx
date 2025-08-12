"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import SidebarNavigator from "./components/navigation/SidebarNavigator";
import Floorplan, {
  FLOORPLAN_VIEWBOX,
  getRoomAnchor,
} from "./components/rooms/landing/Floorplan";
import RoomInfoPanel from "./components/rooms/landing/RoomInfoPanel";

export default function Home() {
  const [hoveredRoom, setHoveredRoom] = useState<number | null>(null);

  // Refs for measurement and overlay
  const layoutRef = useRef<HTMLDivElement | null>(null);
  const svgOuterRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const textCellRefs = useRef<Record<number, HTMLTableCellElement | null>>({});
  const [overlayPath, setOverlayPath] = useState<string | null>(null);

  // Helper: build connector path from room anchor (in viewBox coords) to table cell center (in page coords)
  const recomputeOverlay = useCallback(() => {
    if (!hoveredRoom) {
      setOverlayPath(null);
      return;
    }
    const svg = svgRef.current;
    const svgOuter = svgOuterRef.current;
    const layout = layoutRef.current;
    const cellEl = textCellRefs.current[hoveredRoom];
    if (!svg || !svgOuter || !layout || !cellEl) {
      setOverlayPath(null);
      return;
    }

    // Get room anchor in viewBox coordinates and convert to screen/client coords
    const anchor = getRoomAnchor(hoveredRoom);
    if (!anchor) {
      setOverlayPath(null);
      return;
    }

    const svgRect = svg.getBoundingClientRect();
    const layoutRect = layout.getBoundingClientRect();

    // Convert anchor (viewBox) to pixels using current SVG transform
    const scaleX = svgRect.width / FLOORPLAN_VIEWBOX.width;
    const scaleY = svgRect.height / FLOORPLAN_VIEWBOX.height;
    const anchorClientX = svgRect.left + anchor.x * scaleX;
    const anchorClientY = svgRect.top + anchor.y * scaleY;

    // Compute start point in layout-local coordinates
    const startX = anchorClientX - layoutRect.left;
    const startY = anchorClientY - layoutRect.top;

    // Target: center-left of hovered table row
    const cellRect = cellEl.getBoundingClientRect();
    // Aim to the RIGHT edge-middle of the right-hand text cell
    const targetClientX = cellRect.right; // slight inset from the right border
    const targetClientY = cellRect.top + cellRect.height / 2;
    const endX = targetClientX - layoutRect.left;
    const endY = targetClientY - layoutRect.top;

    // Build a two-segment polyline: go horizontal halfway, then angle to end
    const halfX = startX + (endX - startX) * 0.4;
    const midX = halfX;
    const path = `M ${startX},${startY} L ${midX},${startY} L ${endX},${endY}`;
    setOverlayPath(path);
  }, [hoveredRoom]);

  // Recompute on hover change and on resize/scroll
  useEffect(() => {
    recomputeOverlay();
  }, [recomputeOverlay]);

  useEffect(() => {
    const ro = new ResizeObserver(() => recomputeOverlay());
    if (layoutRef.current) ro.observe(layoutRef.current);
    if (svgOuterRef.current) ro.observe(svgOuterRef.current);
    if (svgRef.current) ro.observe(svgRef.current);
    Object.values(textCellRefs.current).forEach((el) => el && ro.observe(el));
    const onScroll = () => recomputeOverlay();
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onScroll);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onScroll);
    };
  }, [recomputeOverlay]);

  const handleCellRefReady = useCallback(
    (map: Record<number, HTMLTableCellElement | null>) => {
      textCellRefs.current = map;
      // Trigger measurement once refs available
      requestAnimationFrame(() => recomputeOverlay());
    },
    [recomputeOverlay]
  );

  return (
    <div className="flex min-h-screen bg-white">
      <div
        ref={layoutRef}
        className="relative w-2/3 h-screen bg-black flex items-end justify-between pl-8 pr-8"
      >
        {/* Overlay SVG in page coordinates */}
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full z-10"
          xmlns="http://www.w3.org/2000/svg"
        >
          {overlayPath && (
            <path
              d={overlayPath}
              stroke="#d4d4d4"
              strokeWidth="1"
              fill="none"
            />
          )}
        </svg>

        {/* Left info panel */}
        <div className="w-3/5 flex justify-start pb-8 z-0">
          <RoomInfoPanel
            hoveredRoom={hoveredRoom}
            onCellRefReady={handleCellRefReady}
            onRoomHover={setHoveredRoom}
          />
        </div>

        {/* Floorplan wrapper */}
        <div className="w-2/5 flex justify-center pb-8 z-0">
          <div ref={svgOuterRef} className="h-auto w-[34vh] mb-10 mr-10">
            <Floorplan
              hoveredRoom={hoveredRoom}
              svgRef={svgRef}
              onRoomHover={setHoveredRoom}
            />
          </div>
        </div>
      </div>
      <SidebarNavigator onRoomHover={setHoveredRoom} />
    </div>
  );
}
