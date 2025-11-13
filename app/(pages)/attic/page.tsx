"use client";

import { useState, useMemo } from "react";
import LibrarySidebar from "@/app/components/rooms/attic/LibrarySidebar";
import BookShelf from "@/app/components/rooms/attic/BookShelf";
import MobileBookList from "@/app/components/rooms/attic/MobileBookList";
import MobileAtticHeader from "@/app/components/rooms/attic/MobileAtticHeader";
import MobileTopBarNav from "@/app/components/navigation/MobileTopBarNav";
import BookDetailModal from "@/app/components/rooms/attic/BookDetailModal";
import { books } from "@/app/lib/content/attic";
import type { Book } from "@/app/lib/definitions";
import "@/app/components/rooms/attic/attic-styles.css";

export default function Page() {
  const [hoveredBook, setHoveredBook] = useState<Book | null>(null);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [selectedBookIndex, setSelectedBookIndex] = useState<number | undefined>(undefined);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Default book is the last one (currently reading), but display order is reversed
  const defaultBook = useMemo(() => {
    return books.length > 0 ? books[books.length - 1] : null;
  }, []);
  
  // Find index of hovered book or default book in original array
  const bookIndex = useMemo(() => {
    const bookToFind = hoveredBook || defaultBook;
    if (!bookToFind) return undefined;
    return books.findIndex(
      (b) => b.name === bookToFind.name && b.author === bookToFind.author
    );
  }, [hoveredBook, defaultBook]);
  
  const handleBookSelect = (book: Book, index: number) => {
    setSelectedBook(book);
    setSelectedBookIndex(index);
    setIsModalOpen(true);
  };
  
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedBook(null);
    setSelectedBookIndex(undefined);
  };
  
  const isCurrentlyReading = !hoveredBook && !!defaultBook;
  
  return (
    <>
      {/* Desktop Layout */}
      <div className="hidden md:flex content-layout">
        <LibrarySidebar hoveredBook={hoveredBook} defaultBook={defaultBook} bookIndex={bookIndex} />
        <main className="content-main attic-main" style={{ padding: 0, overflow: "hidden", width: "75%" }}>
          <BookShelf books={books} onBookHover={setHoveredBook} />
        </main>
      </div>
      
      {/* Mobile Layout */}
      <div className="md:hidden flex flex-col min-h-screen bg-black text-white">
        <MobileTopBarNav
          svgSrc="/attic.svg"
          svgAlt="Attic schematic"
        />
        <MobileAtticHeader isCurrentlyReading={false} />
        <div className="flex-1 overflow-y-auto min-h-0">
          <MobileBookList books={books} onBookSelect={handleBookSelect} />
        </div>
      </div>
      
      {/* Book Detail Modal (Mobile) */}
      <BookDetailModal
        book={selectedBook}
        bookIndex={selectedBookIndex}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        isCurrentlyReading={selectedBook === defaultBook}
      />
    </>
  );
}
