// app/components/navigation/SubpageSidebar.tsx
"use client";

import Link from "next/link";
import Floorplan from "@/app/components/rooms/landing/Floorplan";
import { navigationData } from "@/app/lib/data";
import { elementHref } from "@/app/lib/data";
import React from "react";
import ArrowIcon from "@/app/components/ui/ArrowIcon";

interface SubpageSidebarProps {
  roomId: number; // 2.6
}

const ROOM_META: Record<number, { name: string; purpose: string }> = {
  1: { name: "Porch", purpose: "Landing" },
  2: { name: "Driveway", purpose: "Projects" },
  3: { name: "Garage", purpose: "Musings" },
  4: { name: "Living Room", purpose: "About" },
  5: { name: "Kitchen", purpose: "Teaching" },
  6: { name: "Bedroom", purpose: "Contact" },
};

export default function SubpageSidebar({ roomId }: SubpageSidebarProps) {
  const meta = ROOM_META[roomId];
  const room = navigationData.find((r) => r.id === roomId);

  return (
    <aside className="content-aside">
      {/* Top header: Floorplan (left) + RETURN (right) */}
      <div className="p-6 pb-0 flex items-start justify-between">
        <div className="flex justify-start">
          <div className="w-[16vh] h-auto">
            <Floorplan hoveredRoom={roomId} />
          </div>
        </div>
        <Link
          href="/"
          className="group inline-flex items-center gap-2 font-futura-triplex-regular tracking-wide underline decoration-dotted decoration-1 underline-offset-4"
        >
          <ArrowIcon
            width={36}
            height={18}
            className="text-white mt-[-0.4rem] transition-colors [&>path]:fill-transparent group-hover:[&>path]:fill-current"
            title="Return"
          />
          RETURN
        </Link>
      </div>

      {/* Content scroll area */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-8 pt-4 flex flex-col gap-6">
          {/* Room title/purpose */}
          <div>
            <p className="text-xl capitalize font-times-regular">
              The {meta.name.toLowerCase()}:
            </p>
            <h1 className="text-6xl leading-none uppercase tracking-wide font-futura-light">
              {meta.purpose}
            </h1>
          </div>

          {/* Room elements list */}
          <div>
            {room?.elements?.length ? (
              <div className="space-y-[0.5rem]">
                {room.elements.map((el) => (
                  <div
                    key={`${el.kind}:${el.slug}`}
                    className="flex items-baseline justify-between"
                  >
                    <Link
                      href={elementHref(el)}
                      className="text-white font-times-duplex underline decoration-dotted decoration-1 underline-offset-2"
                    >
                      {el.title}
                    </Link>
                    {el.year && (
                      <span className="text-white/80 text-sm font-futura-triplex-regular">
                        {el.year}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-white/50 font-times-regular italic"></div>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
