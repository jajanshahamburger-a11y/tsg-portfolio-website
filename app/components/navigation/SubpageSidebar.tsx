// app/components/navigation/SubpageSidebar.tsx
"use client";

import Link from "next/link";
import Floorplan from "@/app/components/rooms/landing/Floorplan";
import { navigationData } from "@/app/lib/data";
import { elementHref } from "@/app/lib/data";
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import ArrowIcon from "@/app/components/ui/ArrowIcon";
import HamburgerIcon from "@/app/components/ui/HamburgerIcon";

interface SubpageSidebarProps {
  roomId: number; // 2-5
}

const ROOM_META: Record<number, { name: string; purpose: string }> = {
  1: { name: "Porch", purpose: "Landing" },
  2: { name: "Driveway", purpose: "Projects" },
  3: { name: "Garage", purpose: "Musings" },
  4: { name: "Living Room", purpose: "About" },
  5: { name: "Kitchen", purpose: "Teaching" },
};

export default function SubpageSidebar({ roomId }: SubpageSidebarProps) {
  const meta = ROOM_META[roomId];
  const room = navigationData.find((r) => r.id === roomId);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const originalBodyOverflow = document.body.style.overflow;
    const originalBodyOverflowX = document.body.style.overflowX;
    const originalHtmlOverflowX = document.documentElement.style.overflowX;
    document.body.style.overflow = "hidden";
    document.body.style.overflowX = "hidden";
    document.documentElement.style.overflowX = "hidden";
    return () => {
      document.body.style.overflow = originalBodyOverflow;
      document.body.style.overflowX = originalBodyOverflowX;
      document.documentElement.style.overflowX = originalHtmlOverflowX;
    };
  }, [isMobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);
  const toggleMenu = () => setMobileMenuOpen((prev) => !prev);

  return (
    <>
      {/* Mobile sticky header - placed outside aside for proper sticky behavior */}
      <div className="md:hidden sticky top-0 z-40 bg-black">
        <div className={`flex items-center justify-between bg-black text-white px-4 py-3 border-b border-white/10 ${isMobileMenuOpen ? 'hidden' : ''}`}>
          <Link
            href="/"
            aria-label="Go back to landing"
            className="inline-flex items-center justify-center text-white"
          >
            <ArrowIcon
              width={28}
              height={14}
              className="text-white [&>path]:fill-transparent"
              title="Return"
            />
          </Link>
          <span className="text-2xl uppercase tracking-wide font-futura-light">
            {meta.purpose}
          </span>
          <button
            type="button"
            onClick={toggleMenu}
            aria-label="Open room menu"
            aria-expanded={isMobileMenuOpen}
            className="inline-flex items-center justify-center text-white"
          >
            <HamburgerIcon
              width={28}
              height={18}
              strokeWidth={1.5}
              title="Menu"
            />
          </button>
        </div>
        {isMobileMenuOpen ? (
          <div className="fixed left-0 right-0 top-0 h-[75vh] z-50 bg-black text-white flex flex-col shadow-lg overflow-hidden max-w-screen box-border">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 flex-shrink-0 overflow-hidden">
              <Link
                href="/"
                aria-label="Go back to landing"
                className="inline-flex items-center justify-center text-white flex-shrink-0"
                onClick={closeMenu}
              >
                <ArrowIcon
                  width={28}
                  height={14}
                  className="text-white [&>path]:fill-transparent"
                />
              </Link>
              <span className="text-2xl uppercase tracking-wide font-futura-light flex-1 text-center px-2 min-w-0 truncate">
                {meta.purpose}
              </span>
              <button
                type="button"
                onClick={toggleMenu}
                aria-label="Close room menu"
                aria-expanded={isMobileMenuOpen}
                className="inline-flex items-center justify-center text-white flex-shrink-0"
              >
                <HamburgerIcon width={28} height={18} strokeWidth={1.5} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 py-6 w-full max-w-full">
              {room?.elements?.length ? (
                <div className="flex flex-col gap-4 w-full max-w-full">
                  {room.elements.map((el) => (
                    <Link
                      key={`${el.kind}:${el.slug}`}
                      href={elementHref(el)}
                      onClick={closeMenu}
                      className="flex justify-between items-center text-base font-times-duplex underline decoration-dotted decoration-1 underline-offset-2 break-words w-full max-w-full"
                    >
                      <span className="flex-1 min-w-0 pr-2 overflow-hidden">{el.title}</span>
                      {el.year && (
                        <span className="text-white/70 text-xs font-futura-triplex-regular flex-shrink-0">
                          {el.year}
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-white/50 font-times-regular italic">
                  Coming soon
                </div>
              )}
            </div>
          </div>
        ) : null}
      </div>

      <aside className="content-aside">
        {/* Top header: RETURN primary action for desktop */}
        <div className="hidden md:flex items-start justify-between gap-6 p-6 pb-0">
          <div className="w-[16vh] h-auto">
            <Floorplan hoveredRoom={roomId} showNumbers={false} />
          </div>
          <Link
            href="/"
            className="group inline-flex items-center gap-2 font-futura-triplex-regular tracking-wide underline decoration-dotted decoration-1 underline-offset-4 min-h-9"
          >
            <ArrowIcon
              width={32}
              height={16}
              className="text-white mt-[-0.25rem] transition-colors [&>path]:fill-transparent group-hover:[&>path]:fill-current"
              title="Return"
            />
            RETURN
          </Link>
        </div>

        {/* Content scroll area */}
        <div className="hidden md:block flex-1 overflow-y-auto">
        <div className="px-4 md:px-8 pt-4 flex flex-col gap-4 md:gap-6">
          {/* Room title/purpose */}
          <div>
            <p className="text-lg md:text-xl capitalize font-times-regular">
              The {meta.name.toLowerCase()}:
            </p>
            <h1 className="text-4xl md:text-6xl leading-none uppercase tracking-wide font-futura-light">
              {meta.purpose}
            </h1>
          </div>

          {/* Room elements list */}
          <div>
            {room?.elements?.length ? (
              <div className="space-y-1">
                {room.elements.map((el) => (
                  <div
                    key={`${el.kind}:${el.slug}`}
                    className="flex items-center justify-between py-1 md:py-0.5 leading-[1.35] md:leading-[1.3]"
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
    </>
  );
}
