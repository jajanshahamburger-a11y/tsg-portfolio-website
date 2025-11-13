// app/components/rooms/attic/BookShelf.tsx
"use client";

import { useState, useEffect } from "react";
import type { Book, BookSpineLayout } from "@/app/lib/definitions";
import { getOrGenerateBookLayout } from "@/app/lib/atticUtils";
import BookSpine from "./BookSpine";

interface BookShelfProps {
  books: Book[];
  onBookHover: (book: Book | null) => void;
}

export default function BookShelf({ books, onBookHover }: BookShelfProps) {
  const [bookLayouts, setBookLayouts] = useState<Array<{ book: Book; layout: BookSpineLayout }>>([]);
  
  // Generate layouts only on client side to avoid hydration mismatch
  // Reverse order: currently reading (last book) on the left, older books on the right
  useEffect(() => {
    const reversedBooks = [...books].reverse();
    setBookLayouts(
      reversedBooks.map((book) => ({
        book,
        layout: getOrGenerateBookLayout(book),
      }))
    );
  }, [books]);
  
  // Don't render until layouts are generated (prevents SSR/client mismatch)
  if (bookLayouts.length === 0) {
    return <div className="book-shelf" />;
  }
  
  return (
    <div className="book-shelf">
      {bookLayouts.map(({ book, layout }, index) => (
        <BookSpine
          key={`${book.name}-${book.author}-${index}`}
          book={book}
          layout={layout}
          onHover={() => onBookHover(book)}
          onLeave={() => onBookHover(null)}
        />
      ))}
    </div>
  );
}

