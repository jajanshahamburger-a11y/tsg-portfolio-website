// app/components/navigation/MobileTopBarNav.tsx
"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import FloorNavigator from "@/app/components/navigation/FloorNavigator";
import HamburgerIcon from "@/app/components/ui/HamburgerIcon";

interface MobileTopBarNavProps {
  svgSrc: string;
  svgAlt: string;
  onOpenCrawlSpace?: () => void;
}

export default function MobileTopBarNav({
  svgSrc,
  svgAlt,
  onOpenCrawlSpace,
}: MobileTopBarNavProps) {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [isMobileMenuOpen]);

  const toggleMenu = () => setMobileMenuOpen((prev) => !prev);

  return (
    <>
      {/* Mobile hamburger navigator */}
      <div className="md:hidden sticky top-0 z-40 bg-black">
        <div className="flex items-start justify-between px-4 py-3 border-b border-white/10">
          {isMobileMenuOpen ? (
            <div className="flex items-center gap-3 flex-1">
              <Image
                src={svgSrc}
                alt={svgAlt}
                width={60}
                height={60}
                className="w-16 h-auto"
              />
              <div className="flex-1">
                <FloorNavigator onOpenCrawlSpace={onOpenCrawlSpace} />
              </div>
            </div>
          ) : (
            <span className="text-2xl font-times-triplex-bold uppercase tracking-wide">
              TIA-SIMONE GARDNER
            </span>
          )}
          <button
            type="button"
            onClick={toggleMenu}
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            className="inline-flex items-center justify-center text-white flex-shrink-0 mt-1"
          >
            <HamburgerIcon
              width={28}
              height={18}
              strokeWidth={1.5}
              title={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            />
          </button>
        </div>
      </div>
    </>
  );
}

