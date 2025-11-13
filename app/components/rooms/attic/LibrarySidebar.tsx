// app/components/rooms/attic/LibrarySidebar.tsx
"use client";

import FloorNavigator from "@/app/components/navigation/FloorNavigator";
import LibraryInfoPanel from "./LibraryInfoPanel";
import type { Book } from "@/app/lib/definitions";
import Image from "next/image";

interface LibrarySidebarProps {
  hoveredBook: Book | null;
  defaultBook: Book | null;
  bookIndex?: number;
}

export default function LibrarySidebar({
  hoveredBook,
  defaultBook,
  bookIndex,
}: LibrarySidebarProps) {
  return (
    <aside className="content-aside library-sidebar">
      <div className="ml-6 px-3 md:px-4 pt-4 md:pt-6 flex items-center ">
        <Image
          src="/attic.svg"
          alt="Attic schematic"
          width={80}
          height={80}
          className="w-24 h-auto mt-4"
        />
        <FloorNavigator />
      </div>
      <div className="ml-6 -mb-6 px-3 md:px-4 pt-4 md:pt-6">
        <div>
          <h1 className="text-4xl md:text-6xl leading-none uppercase tracking-wide font-futura-light text-white">
            a bookshelf
          </h1>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto pt-4 md:pt-6">
        <div className="library-sidebar__divider mb-6"></div>
        <div className="px-3 md:px-4">
          <LibraryInfoPanel
            hoveredBook={hoveredBook}
            defaultBook={defaultBook}
            bookIndex={bookIndex}
          />
        </div>
      </div>
    </aside>
  );
}
