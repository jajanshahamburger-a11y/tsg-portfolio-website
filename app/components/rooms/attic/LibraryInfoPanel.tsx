// app/components/rooms/attic/LibraryInfoPanel.tsx
"use client";

import type { Book } from "@/app/lib/definitions";
import SmartImage from "@/app/components/ui/SmartImage";

interface LibraryInfoPanelProps {
  hoveredBook: Book | null;
  defaultBook: Book | null;
  bookIndex?: number;
}

export default function LibraryInfoPanel({
  hoveredBook,
  defaultBook,
  bookIndex,
}: LibraryInfoPanelProps) {
  const displayBook = hoveredBook || defaultBook;
  const isCurrentlyReading = !hoveredBook && defaultBook;
  
  if (!displayBook) {
    return (
      <div className="library-info-panel">
        <p className="text-white/60 font-times-regular italic">No books available</p>
      </div>
    );
  }
  
  return (
    <div className="library-info-panel">
      {displayBook.coverImage && (
        <div className="library-info-panel__cover">
          <SmartImage
            src={displayBook.coverImage}
            alt={`Cover of ${displayBook.name} by ${displayBook.author}`}
            width={300}
            height={450}
            className="w-full h-auto object-cover"
          />
        </div>
      )}
      <div className="library-info-panel__details">
        {isCurrentlyReading && (
          <p className="library-info-panel__label font-futura-regular text-white/80 uppercase tracking-wide text-sm mb-2">
            Currently Reading
          </p>
        )}
        <h2 className="library-info-panel__title">
          {displayBook.name}
          {bookIndex !== undefined && (
            <span className="library-info-panel__title-number font-futura-regular">
              {" "}#{bookIndex + 1}
            </span>
          )}
        </h2>
        <p className="library-info-panel__author font-times-duplex">
          {displayBook.author}
        </p>
        {displayBook.date && (
          <p className="library-info-panel__date font-times-regular text-white/70">
            {displayBook.date}
          </p>
        )}
        {displayBook.note && (
          <p className="library-info-panel__note font-times-italic text-white/60">
            {displayBook.note}
          </p>
        )}
      </div>
    </div>
  );
}

