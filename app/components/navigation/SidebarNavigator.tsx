// app/components/navigation/SidebarNavigator.tsx
"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { navigationData, elementHref } from "@/app/lib/data";
import WindowView, {
  WINDOW_LOCATION_LABEL,
  type WindowMetadata,
} from "@/app/components/navigation/WindowView";
import Modal from "@/app/components/ui/Modal";

interface SidebarNavigatorProps {
  onRoomHover?: (roomId: number | null) => void;
}

export default function SidebarNavigator({
  onRoomHover,
}: SidebarNavigatorProps) {
  const [isWindowModalOpen, setWindowModalOpen] = useState(false);
  const [windowMeta, setWindowMeta] = useState<{
    lastUpdated: Date | null;
    location: string;
  }>({ lastUpdated: null, location: WINDOW_LOCATION_LABEL });

  const handleWindowMeta = useCallback((meta: WindowMetadata) => {
    setWindowMeta({ lastUpdated: meta.lastUpdated, location: meta.location });
  }, []);

  const formatterShort = useMemo(
    () =>
      new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Chicago",
        hour: "numeric",
        minute: "2-digit",
      }),
    []
  );

  const formatterLong = useMemo(
    () =>
      new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Chicago",
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        timeZoneName: "short",
      }),
    []
  );

  const formattedShort = useMemo(() => {
    if (!windowMeta.lastUpdated) return null;
    return formatterShort.format(windowMeta.lastUpdated);
  }, [formatterShort, windowMeta.lastUpdated]);

  const formattedLong = useMemo(() => {
    if (!windowMeta.lastUpdated) return null;
    return formatterLong.format(windowMeta.lastUpdated);
  }, [formatterLong, windowMeta.lastUpdated]);

  return (
    <div className="w-full md:w-1/3 h-auto md:h-screen bg-white text-black flex flex-col">
      <div className="hidden md:block sticky top-0 bg-white z-10 px-6 py-6 md:px-8 md:py-8">
        <h1 className="text-3xl md:text-4xl font-times-triplex-bold text-center">
          TIA-SIMONE GARDNER
        </h1>
      </div>
      <div className="flex-1 overflow-y-auto">
        <div className="px-6 md:px-8 pb-6 pt-6 md:pt-0 space-y-6">
          <div className="hidden md:block">
            <p className="text-md md:text-base font-times-duplex text-black/80 leading-relaxed">
              Welcome to my house. Wander through each room to find the
              projects, writings, and teachings that shape my practice.{" "}
              <button
                type="button"
                onClick={() => setWindowModalOpen(true)}
                className="text-md md:text-base font-times-triplex-bold italic text-black/85 underline decoration-dotted decoration-1 underline-offset-2 hover:text-black transition cursor-pointer"
              >
                ☔︎ click to take a look out the window... ☀︎
              </button>
            </p>
          </div>
          <div className="md:hidden space-y-3 text-center">
            <WindowView
              onMetadataChange={handleWindowMeta}
              className="mx-auto"
              showMeta={false}
            />
            <p className="text-[0.75rem] font-futura-triplex-regular text-black/60 uppercase">
              {windowMeta.lastUpdated
                ? `The sky at ${formatterShort.format(
                    windowMeta.lastUpdated
                  )} in ${windowMeta.location}`
                : "getting the sky…"}
            </p>
          </div>
        </div>
        <div className="border-t border-gray-300 pt-4 md:pt-0">
          {navigationData.map((room, index) => (
            <div
              key={room.id}
              onMouseEnter={() => onRoomHover?.(room.id)}
              onMouseLeave={() => onRoomHover?.(null)}
            >
              <div className="p-4 md:p-8">
                <h2 className="text-base md:text-lg font-futura-triplex-bold">
                  {room.id}. {room.name}
                </h2>
                <div className="pl-2 md:pl-4 space-y-1">
                  {room.elements.map((element) => (
                    <div
                      key={`${element.kind}:${element.slug}`}
                      className="flex justify-between items-center text-base md:text-lg py-1 md:py-0.5 leading-[1.35] md:leading-[1.3]"
                    >
                      <Link
                        href={elementHref(element)}
                        className="font-times-duplex underline decoration-dotted decoration-1 underline-offset-2"
                      >
                        {element.title}
                      </Link>
                      {element.year && (
                        <span className="font-futura-triplex-regular text-sm">
                          {element.year}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              {index < navigationData.length - 1 && (
                <hr className="border-gray-300" />
              )}
            </div>
          ))}
        </div>
      </div>
      <Modal
        open={isWindowModalOpen}
        onClose={() => setWindowModalOpen(false)}
        ariaLabel="Look out the window"
        overlayClassName="bg-black/60"
        panelClassName="w-[92vw] md:w-[80vw] lg:w-[70vw] max-w-6xl max-h-[92vh] overflow-auto bg-white text-black border border-black/40 p-8 md:p-12"
      >
        <div className="space-y-6 text-black">
          <WindowView
            size="expanded"
            showMeta={false}
            onMetadataChange={handleWindowMeta}
            className="mx-auto"
          />
          <div className="flex items-center justify-between">
            <p className="text-sm md:text-base font-futura-triplex-regular text-black/60 uppercase">
              {windowMeta.lastUpdated
                ? `The sky at ${formatterShort.format(
                    windowMeta.lastUpdated
                  )} in ${windowMeta.location}`
                : "Fetching the sky…"}
            </p>
            <button
              type="button"
              onClick={() => setWindowModalOpen(false)}
              className="text-sm md:text-base font-futura-triplex-regular border border-black px-8 py-2 pt-4 rounded-full hover:bg-black hover:text-white transition cursor-pointer uppercase"
            >
              Close
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
