"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import SidebarNavigator from "./components/navigation/SidebarNavigator";
import Floorplan, {
  FLOORPLAN_VIEWBOX,
  getRoomAnchor,
} from "./components/rooms/landing/Floorplan";
import RoomInfoPanel from "./components/rooms/landing/RoomInfoPanel";
import FloorNavigator from "./components/navigation/FloorNavigator";
import Modal from "@/app/components/ui/Modal";
import { useRouter } from "next/navigation";

export default function Home() {
  const [hoveredRoom, setHoveredRoom] = useState<number | null>(null);
  const [showCrawlModal, setShowCrawlModal] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const router = useRouter();

  // Refs for measurement and overlay
  const layoutRef = useRef<HTMLDivElement | null>(null);
  const svgOuterRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const textCellRefs = useRef<Record<number, HTMLTableCellElement | null>>({});
  const [overlayPath, setOverlayPath] = useState<string | null>(null);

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

    const anchor = getRoomAnchor(hoveredRoom);
    if (!anchor) {
      setOverlayPath(null);
      return;
    }

    const svgRect = svg.getBoundingClientRect();
    const layoutRect = layout.getBoundingClientRect();

    const scaleX = svgRect.width / FLOORPLAN_VIEWBOX.width;
    const scaleY = svgRect.height / FLOORPLAN_VIEWBOX.height;
    const anchorClientX = svgRect.left + anchor.x * scaleX;
    const anchorClientY = svgRect.top + anchor.y * scaleY;

    const startX = anchorClientX - layoutRect.left;
    const startY = anchorClientY - layoutRect.top;

    const cellRect = cellEl.getBoundingClientRect();
    const targetClientX = cellRect.right;
    const targetClientY = cellRect.top + cellRect.height / 2;
    const endX = targetClientX - layoutRect.left;
    const endY = targetClientY - layoutRect.top;

    const halfX = startX + (endX - startX) * 0.4;
    const midX = halfX;
    const path = `M ${startX},${startY} L ${midX},${startY} L ${endX},${endY}`;
    setOverlayPath(path);
  }, [hoveredRoom]);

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
      requestAnimationFrame(() => recomputeOverlay());
    },
    [recomputeOverlay]
  );

  const openCrawlSpaceModal = () => setShowCrawlModal(true);
  const handleEnterCrawlSpace = () => {
    // Fade to full black, then navigate
    setFadeOut(true);
    setTimeout(() => router.push("/crawl-space"), 1000);
  };

  return (
    <div className="flex min-h-screen bg-white">
      {/* Top-left floor navigator */}
      <div className="absolute top-4 left-4 z-20">
        <FloorNavigator onOpenCrawlSpace={openCrawlSpaceModal} />
      </div>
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

      {/* Entry modal rendered on top of landing */}
      <Modal
        open={showCrawlModal}
        onClose={() => setShowCrawlModal(false)}
        ariaLabel="Enter Crawl Space"
        overlayClassName="bg-black/70"
      >
        <h1 className="text-3xl font-futura-light mb-3 uppercase tracking-wide">
          Enter the Crawl Space?
        </h1>
        <p className="font-times-regular text-white/80 mb-6">
          A black expanse with an interactive graph. Audio may play.
        </p>
        <div className="flex gap-4 justify-end">
          <button
            className="px-4 py-2 border border-white/30 hover:bg-white hover:text-black transition font-futura-triplex-regular"
            onClick={handleEnterCrawlSpace}
          >
            Enter
          </button>
          <button
            className="px-4 py-2 border border-white/10 text-white/60 font-futura-triplex-regular"
            onClick={() => setShowCrawlModal(false)}
          >
            Cancel
          </button>
        </div>
      </Modal>

      {/* Global fade to black when entering */}
      {fadeOut && (
        <div className="fixed inset-0 z-[1200] bg-black animate-[fadeout_0.5s_ease_forwards]" />
      )}
      <style>{`@keyframes fadeout { from { opacity: 0; } to { opacity: 1; } }`}</style>
    </div>
  );
}
