// app/components/rooms/attic/MobileBookList.tsx
"use client";

import type { Book } from "@/app/lib/definitions";

interface MobileBookListProps {
  books: Book[];
  onBookSelect: (book: Book, index: number) => void;
}

export default function MobileBookList({
  books,
  onBookSelect,
}: MobileBookListProps) {
  // Reverse order: currently reading (last book) on top, older books below
  const reversedBooks = [...books].reverse();

  return (
    <div className="mobile-book-list">
      {reversedBooks.map((book, displayIndex) => {
        // Calculate original index (reversed, so last book becomes first)
        const originalIndex = books.length - 1 - displayIndex;
        
        return (
          <button
            key={`${book.name}-${book.author}-${originalIndex}`}
            className="mobile-book-item"
            onClick={() => onBookSelect(book, originalIndex)}
            type="button"
          >
            <div className="mobile-book-item__content">
              {book.glyph && (
                <div className="mobile-book-item__glyph">{book.glyph}</div>
              )}
              <div className="mobile-book-item__text">
                <h3 className="mobile-book-item__title font-times-italic">
                  {book.name}
                </h3>
                <p className="mobile-book-item__author font-times-duplex">
                  {book.author}
                </p>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

