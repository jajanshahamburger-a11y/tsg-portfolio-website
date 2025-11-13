"use client";

import {
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export const WINDOW_LOCATION_LABEL = "Minneapolis, Minnesota";

export type WindowMetadata = {
  lastUpdated: Date;
  location: string;
};

type WindowViewProps = {
  size?: "compact" | "expanded";
  showMeta?: boolean;
  onMetadataChange?: (meta: WindowMetadata) => void;
  className?: string;
};

type SunTimes = {
  sunrise: Date;
  sunset: Date;
  solarNoon: Date;
  civilTwilightBegin: Date;
  civilTwilightEnd: Date;
};

type GradientColors = {
  sky: string;
  ground: string;
  horizon: string;
};

const DEFAULT_COLORS: GradientColors = {
  sky: "#78c5ff",
  ground: "#3cae57",
  horizon: "#f7f5ef",
};

const COLOR_PALETTE = {
  dawnSky: "#f0b6d8",
  daySky: "#7cc9ff",
  duskSky: "#f2a0c3",
  nightSky: "#1b2647",
  dawnGround: "#3f8747",
  dayGround: "#3dad55",
  duskGround: "#2f6d38",
  nightGround: "#13371d",
  horizon: "#f7f5ef",
} as const;

const MINNEAPOLIS_COORDS = {
  lat: 44.9778,
  lng: -93.265,
};

const SASH_MIN_VISIBLE = 36;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const hexToRgb = (hex: string): [number, number, number] => {
  const normalized = hex.replace("#", "");
  const bigint = parseInt(normalized, 16);
  return [(bigint >> 16) & 255, (bigint >> 8) & 255, bigint & 255];
};

const rgbToHex = (rgb: [number, number, number]): string => {
  const [r, g, b] = rgb.map((channel) =>
    Math.round(clamp(channel, 0, 255)).toString(16).padStart(2, "0")
  );
  return `#${r}${g}${b}`;
};

const interpolateHex = (start: string, end: string, factor: number) => {
  const t = clamp(factor, 0, 1);
  const startRgb = hexToRgb(start);
  const endRgb = hexToRgb(end);
  const result: [number, number, number] = [0, 0, 0];
  for (let i = 0; i < 3; i += 1) {
    result[i] = startRgb[i] + (endRgb[i] - startRgb[i]) * t;
  }
  return rgbToHex(result);
};

const parseSunTimes = (results: Record<string, string>): SunTimes | null => {
  try {
    return {
      sunrise: new Date(results.sunrise),
      sunset: new Date(results.sunset),
      solarNoon: new Date(results.solar_noon),
      civilTwilightBegin: new Date(results.civil_twilight_begin),
      civilTwilightEnd: new Date(results.civil_twilight_end),
    };
  } catch (error) {
    console.error("Failed to parse sun times", error);
    return null;
  }
};

const computeGradientColors = (now: Date, sunTimes?: SunTimes | null) => {
  if (!sunTimes) {
    return DEFAULT_COLORS;
  }

  const nowMs = now.getTime();
  const sunrise = sunTimes.sunrise.getTime();
  const sunset = sunTimes.sunset.getTime();
  const solarNoon = sunTimes.solarNoon.getTime();
  const civilBegin = sunTimes.civilTwilightBegin.getTime();
  const civilEnd = sunTimes.civilTwilightEnd.getTime();

  const safeRatio = (numerator: number, denominator: number) =>
    denominator === 0 ? 0 : clamp(numerator / denominator, 0, 1);

  let sky: string;
  let ground: string;

  if (nowMs <= civilBegin || nowMs >= civilEnd) {
    sky = COLOR_PALETTE.nightSky;
    ground = COLOR_PALETTE.nightGround;
  } else if (nowMs < sunrise) {
    const t = safeRatio(nowMs - civilBegin, sunrise - civilBegin);
    sky = interpolateHex(COLOR_PALETTE.nightSky, COLOR_PALETTE.dawnSky, t);
    ground = interpolateHex(
      COLOR_PALETTE.nightGround,
      COLOR_PALETTE.dawnGround,
      t
    );
  } else if (nowMs < solarNoon) {
    const t = safeRatio(nowMs - sunrise, solarNoon - sunrise);
    sky = interpolateHex(COLOR_PALETTE.dawnSky, COLOR_PALETTE.daySky, t);
    ground = interpolateHex(
      COLOR_PALETTE.dawnGround,
      COLOR_PALETTE.dayGround,
      t
    );
  } else if (nowMs < sunset) {
    const t = safeRatio(nowMs - solarNoon, sunset - solarNoon);
    sky = interpolateHex(COLOR_PALETTE.daySky, COLOR_PALETTE.duskSky, t);
    ground = interpolateHex(
      COLOR_PALETTE.dayGround,
      COLOR_PALETTE.duskGround,
      t
    );
  } else {
    const t = safeRatio(nowMs - sunset, civilEnd - sunset);
    sky = interpolateHex(COLOR_PALETTE.duskSky, COLOR_PALETTE.nightSky, t);
    ground = interpolateHex(
      COLOR_PALETTE.duskGround,
      COLOR_PALETTE.nightGround,
      t
    );
  }

  return {
    sky,
    ground,
    horizon: COLOR_PALETTE.horizon,
  } satisfies GradientColors;
};

export default function WindowView({
  size = "compact",
  showMeta = true,
  onMetadataChange,
  className,
}: WindowViewProps) {
  const [sunTimes, setSunTimes] = useState<SunTimes | null>(null);
  const [colors, setColors] = useState<GradientColors>(DEFAULT_COLORS);
  const [isLoading, setIsLoading] = useState(true);
  const [frameProgress, setFrameProgress] = useState(0);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const pointerState = useRef<{
    pointerId: number;
    startY: number;
    startProgress: number;
    originalBodyOverflow?: string;
  } | null>(null);
  const [viewportSize, setViewportSize] = useState({ width: 0, height: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => {
    const node = viewportRef.current;
    if (!node) return;
    const updateSize = () => {
      setViewportSize({ width: node.offsetWidth, height: node.offsetHeight });
    };
    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const gradientStyle = useMemo(() => {
    return {
      backgroundImage: `linear-gradient(to top, ${colors.ground} 0%, ${colors.ground} 40%, ${colors.horizon} 55%, ${colors.sky} 100%)`,
    } as const;
  }, [colors]);

  useEffect(() => {
    let isActive = true;
    const fetchSunTimes = async () => {
      try {
        const url = `https://api.sunrise-sunset.org/json?lat=${MINNEAPOLIS_COORDS.lat}&lng=${MINNEAPOLIS_COORDS.lng}&formatted=0`;
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout
        
        const response = await fetch(url, {
          signal: controller.signal,
          headers: {
            'Accept': 'application/json',
          },
        }).catch((fetchError) => {
          if (fetchError.name === 'AbortError') {
            throw new Error('Request timeout');
          }
          throw fetchError;
        });
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
          throw new Error(`Sunrise API error: ${response.status}`);
        }
        const data = await response.json();
        if (data.status !== "OK") {
          throw new Error(`Sunrise API status: ${data.status}`);
        }
        const parsed = parseSunTimes(data.results);
        if (parsed && isActive) {
          setSunTimes(parsed);
        }
      } catch (error) {
        if (isActive) {
          // Only log if component is still mounted
          if (error instanceof Error) {
            console.warn("Failed to load sun position data:", error.message);
          } else {
            console.warn("Failed to load sun position data:", error);
          }
        }
      } finally {
        if (isActive) setIsLoading(false);
      }
    };

    void fetchSunTimes();
    return () => {
      isActive = false;
    };
  }, []);

  const updateColors = useCallback(() => {
    const now = new Date();
    setColors(computeGradientColors(now, sunTimes));
    // Always set lastUpdated so parent component knows we're ready
    // (even if using default colors due to API failure)
    setLastUpdated(now);
  }, [sunTimes]);

  useEffect(() => {
    updateColors();
    const interval = window.setInterval(updateColors, 60_000);
    return () => {
      window.clearInterval(interval);
      // Cleanup: restore body scroll if component unmounts during drag
      if (pointerState.current?.originalBodyOverflow !== undefined) {
        document.body.style.overflow = pointerState.current.originalBodyOverflow;
      }
    };
  }, [updateColors]);

  const releasePointer = useCallback(
    (target: HTMLDivElement, pointerId: number) => {
      try {
        target.releasePointerCapture(pointerId);
      } catch {}
      // Restore body scroll
      if (pointerState.current?.originalBodyOverflow !== undefined) {
        document.body.style.overflow = pointerState.current.originalBodyOverflow;
      }
      pointerState.current = null;
      setIsDragging(false);
    },
    []
  );

  const handleDragStart = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (!viewportRef.current) return;
      const maxLift = Math.max(viewportSize.height - SASH_MIN_VISIBLE, 0);
      if (maxLift <= 0) return;
      event.preventDefault();
      // Prevent body scroll during drag on mobile
      const originalBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      pointerState.current = {
        pointerId: event.pointerId,
        startY: event.clientY,
        startProgress: frameProgress,
        originalBodyOverflow,
      };
      setIsDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.focus({ preventScroll: true });
    },
    [frameProgress, viewportSize.height]
  );

  const handleDragMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      const state = pointerState.current;
      if (!viewportRef.current || !state) return;
      const { startY, startProgress, pointerId } = state;
      if (event.pointerId !== pointerId) return;
      // Prevent default to stop scrolling on mobile
      event.preventDefault();
      const maxLift = Math.max(viewportSize.height - SASH_MIN_VISIBLE, 1);
      if (maxLift <= 0) return;
      const delta = startY - event.clientY;
      const movement = delta / maxLift;
      const newProgress = clamp(startProgress + movement, 0, 1);
      setFrameProgress(newProgress);
    },
    [viewportSize.height]
  );

  const handleDragEnd = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      const state = pointerState.current;
      if (!state || event.pointerId !== state.pointerId) return;
      releasePointer(event.currentTarget, event.pointerId);
    },
    [releasePointer]
  );

  const handleKeyDown = useCallback((event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    const step = event.metaKey || event.ctrlKey ? 0.25 : 0.05;
    setFrameProgress((prev) =>
      clamp(prev + (event.key === "ArrowUp" ? step : -step), 0, 1)
    );
  }, []);

  const maxLift = Math.max(viewportSize.height - SASH_MIN_VISIBLE, 0);
  const sashOffset = -frameProgress * maxLift;
  const veilStyle = useMemo(() => {
    return {
      height: `${Math.round((1 - frameProgress) * 100)}%`,
    } as const;
  }, [frameProgress]);

  useEffect(() => {
    if (!lastUpdated || !onMetadataChange) return;
    onMetadataChange({ lastUpdated, location: WINDOW_LOCATION_LABEL });
  }, [lastUpdated, onMetadataChange]);

  const timeFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Chicago",
        hour: "numeric",
        minute: "2-digit",
      }),
    []
  );

  const metaText = useMemo(() => {
    if (!showMeta) return null;
    if (isLoading) return "Loading Minneapolis sky…";
    if (!lastUpdated) return "Minneapolis sky, live";
    return `Minneapolis sky — updated ${timeFormatter.format(lastUpdated)}`;
  }, [isLoading, lastUpdated, showMeta, timeFormatter]);

  const containerClassName = useMemo(() => {
    const baseClass =
      size === "expanded"
        ? "landing-window landing-window--expanded"
        : "landing-window landing-window--compact";
    return className ? `${baseClass} ${className}` : baseClass;
  }, [className, size]);

  return (
    <div className={containerClassName}>
      <div className="landing-window__viewport">
        <div className="landing-window__bounds" ref={viewportRef}>
          <div
            className="landing-window__scene"
            style={gradientStyle}
            aria-hidden="true"
          />
          <div
            className="landing-window__veil"
            style={veilStyle}
            aria-hidden="true"
          />
          <div
            role="slider"
            tabIndex={0}
            aria-label="Window frame position"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(frameProgress * 100)}
            className={`landing-window__sash${
              isDragging ? " landing-window__sash--dragging" : ""
            }`}
            style={{ transform: `translateY(${sashOffset}px)` }}
            onPointerDown={handleDragStart}
            onPointerMove={handleDragMove}
            onPointerUp={handleDragEnd}
            onPointerCancel={handleDragEnd}
            onKeyDown={handleKeyDown}
          />
        </div>
        <div className="landing-window__frame" aria-hidden="true" />
      </div>
      {showMeta && metaText && (
        <div className="landing-window__meta" aria-live="polite">
          {metaText}
        </div>
      )}
    </div>
  );
}
