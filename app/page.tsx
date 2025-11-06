"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SidebarNavigator from "./components/navigation/SidebarNavigator";
import Floorplan, {
  FLOORPLAN_VIEWBOX,
  getRoomAnchor,
} from "./components/rooms/landing/Floorplan";
import RoomInfoPanel from "./components/rooms/landing/RoomInfoPanel";
import FloorNavigator from "./components/navigation/FloorNavigator";
import HamburgerIcon from "@/app/components/ui/HamburgerIcon";
import Modal from "@/app/components/ui/Modal";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { CRAWL_SPACE_AUDIO, CRAWL_SPACE_SESSION_KEYS } from "@/app/lib/audio";

const AUDIO_TIMINGS = {
  navigationPadding: 300,
  creakFallbackDuration: 2000,
} as const;

export default function Home() {
  const [hoveredRoom, setHoveredRoom] = useState<number | null>(null);
  const [showCrawlModal, setShowCrawlModal] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [fadeDurationMs, setFadeDurationMs] = useState<number>(
    AUDIO_TIMINGS.creakFallbackDuration
  );
  const router = useRouter();
  const pathname = usePathname();
  const [isMobileNavOpen, setMobileNavOpen] = useState(false);

  const audioRefs = useRef<{
    creak: HTMLAudioElement | null;
  }>({ creak: null });
  const timeoutsRef = useRef<number[]>([]);

  // Refs for measurement and overlay
  const layoutRef = useRef<HTMLDivElement | null>(null);
  const svgOuterRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const textCellRefs = useRef<Record<number, HTMLTableCellElement | null>>({});
  const [overlayPath, setOverlayPath] = useState<string | null>(null);

  const clearTimers = useCallback(() => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
  }, []);

  const stopAudio = useCallback((audio: HTMLAudioElement | null) => {
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
    audio.volume = 0;
  }, []);

  const registerTimeout = useCallback((fn: () => void, delay: number) => {
    const id = window.setTimeout(() => {
      timeoutsRef.current = timeoutsRef.current.filter(
        (storedId) => storedId !== id
      );
      fn();
    }, delay);
    timeoutsRef.current.push(id);
    return id;
  }, []);

  const playEntrySounds = useCallback(() => {
    clearTimers();

    const { creak } = audioRefs.current;
    if (!creak) {
      return { audioDuration: AUDIO_TIMINGS.creakFallbackDuration };
    }

    stopAudio(creak);

    creak.currentTime = 0;
    creak.volume = 0.9;
    void creak.play().catch(() => {});

    const durationMs =
      Number.isFinite(creak.duration) && creak.duration > 0
        ? creak.duration * 1000
        : AUDIO_TIMINGS.creakFallbackDuration;

    return { audioDuration: durationMs };
  }, [clearTimers, stopAudio]);

  useEffect(() => {
    const creak = new Audio(CRAWL_SPACE_AUDIO.creak);
    creak.preload = "auto";
    creak.volume = 0;
    const handleEnded = () => stopAudio(creak);
    creak.addEventListener("ended", handleEnded);
    audioRefs.current.creak = creak;

    return () => {
      clearTimers();
      stopAudio(audioRefs.current.creak);
      audioRefs.current.creak = null;
      creak.removeEventListener("ended", handleEnded);
    };
  }, [clearTimers, stopAudio]);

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

  useEffect(() => {
    setMobileNavOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMobileNavOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [isMobileNavOpen]);

  const handleMobileNavToggle = () => {
    setMobileNavOpen((prev) => !prev);
  };

  const openCrawlSpaceModal = () => {
    setMobileNavOpen(false);
    setShowCrawlModal(true);
  };
  const handleEnterCrawlSpace = () => {
    // Fade to full black, then navigate
    setShowCrawlModal(false);
    setFadeOut(true);
    try {
      sessionStorage.setItem(
        CRAWL_SPACE_SESSION_KEYS.enterFlag,
        Date.now().toString()
      );
    } catch {}
    const result = playEntrySounds();
    const audioDuration =
      result?.audioDuration ?? AUDIO_TIMINGS.creakFallbackDuration;
    setFadeDurationMs(audioDuration);
    const navigationDelay = Math.max(
      audioDuration + AUDIO_TIMINGS.navigationPadding,
      1400
    );
    registerTimeout(() => router.push("/crawl-space"), navigationDelay);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Mobile hamburger navigator */}
      <div className="md:hidden sticky top-0 z-40">
        {!isMobileNavOpen && (
          <div className="bg-black text-white flex items-center justify-between px-4 py-3 border-b border-white/10">
            <span className="text-2xl font-times-triplex-bold uppercase tracking-wide">
              TIA-SIMONE GARDNER
            </span>
            <button
              type="button"
              onClick={handleMobileNavToggle}
              aria-label="Open navigation menu"
              aria-expanded={isMobileNavOpen}
              className="inline-flex items-center justify-center text-white"
            >
              <HamburgerIcon
                width={28}
                height={18}
                strokeWidth={1.5}
                title="Close navigation menu"
              />
            </button>
          </div>
        )}
      </div>

      {isMobileNavOpen ? (
        <div className="md:hidden fixed inset-x-0 top-0 h-[75vh] z-50 bg-black text-white flex flex-col shadow-lg">
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
            <span className="text-2xl font-times-triplex-bold uppercase tracking-wide">
              TIA-SIMONE GARDNER
            </span>
            <button
              type="button"
              onClick={handleMobileNavToggle}
              aria-label="Close navigation menu"
              aria-expanded={isMobileNavOpen}
              className="inline-flex items-center justify-center text-white"
            >
              <HamburgerIcon
                width={28}
                height={18}
                strokeWidth={1.5}
                title="Close navigation menu"
              />
            </button>
          </div>
          <div className="flex-1 flex flex-col justify-end px-4 pb-8">
            <div className="flex items-end justify-between">
              <div className="w-[43vw] max-w-[240px]">
                <Floorplan
                  hoveredRoom={hoveredRoom}
                  onRoomHover={setHoveredRoom}
                />
              </div>
              <div className="flex flex-col items-start text-white">
                <Image
                  src="/main.svg"
                  alt="Main floor schematic"
                  width={140}
                  height={140}
                  className="ml-6  w-28 h-auto"
                />
                <FloorNavigator onOpenCrawlSpace={openCrawlSpaceModal} />
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <div className="relative flex flex-col md:flex-row flex-1">
        {/* Top-left floor navigator */}
        <div className="hidden md:block absolute top-4 left-4 z-20">
          <FloorNavigator onOpenCrawlSpace={openCrawlSpaceModal} />
        </div>
        <div
          ref={layoutRef}
          className="relative hidden md:flex md:w-2/3 h-screen bg-black items-end justify-between pl-8 pr-8"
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

      {/* Entry modal rendered on top of landing */}
      <Modal
        open={showCrawlModal}
        onClose={() => setShowCrawlModal(false)}
        ariaLabel="Enter Crawl Space"
        overlayClassName="bg-black/70"
      >
        <h1 className="text-3xl font-futura-light mb-3 uppercase tracking-wide text-center leading-tight">
          Would you like to <br /> enter the crawl space?
        </h1>
        <p className="text-white/60 text-center mb-4">( audio will play )</p>
        <div className="flex gap-4 justify-center">
          <button
            className="px-4 pt-2 border border-white/30 hover:bg-white hover:text-black transition font-futura-triplex-regular cursor-pointer"
            onClick={handleEnterCrawlSpace}
          >
            ENTER
          </button>
          <button
            className="px-4 pt-2 border border-white/10 text-white/60 font-futura-triplex-regular cursor-pointer"
            onClick={() => setShowCrawlModal(false)}
          >
            CANCEL
          </button>
        </div>
      </Modal>

      {/* Global fade to black when entering */}
      {fadeOut && (
        <div
          className="fixed inset-0 z-[1200] bg-black"
          style={{ animation: `fadeout ${fadeDurationMs}ms ease forwards` }}
        />
      )}
      <style>{`@keyframes fadeout { from { opacity: 0; } to { opacity: 1; } }`}</style>
    </div>
  );
}
