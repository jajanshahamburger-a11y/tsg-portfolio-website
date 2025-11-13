// app/components/rooms/attic/BookDetailModal.tsx
"use client";

import Modal from "@/app/components/ui/Modal";
import SmartImage from "@/app/components/ui/SmartImage";
import type { Book } from "@/app/lib/definitions";

interface BookDetailModalProps {
  book: Book | null;
  bookIndex?: number;
  isOpen: boolean;
  onClose: () => void;
  isCurrentlyReading?: boolean;
}

export default function BookDetailModal({
  book,
  bookIndex,
  isOpen,
  onClose,
  isCurrentlyReading = false,
}: BookDetailModalProps) {
  if (!book) return null;

  return (
    <Modal
      open={isOpen}
      onClose={onClose}
      ariaLabel={`Book details: ${book.name}`}
      overlayClassName="bg-black/80"
      panelClassName="max-w-[90vw] max-h-[85vh] overflow-auto bg-black border border-white/20 p-6 outline-none"
    >
      <div className="book-detail-modal">
        {isCurrentlyReading && (
          <p className="book-detail-modal__label font-futura-regular text-white/80 uppercase tracking-wide text-sm mb-4">
            Currently Reading
          </p>
        )}
        
        {book.coverImage && (
          <div className="book-detail-modal__cover mb-6">
            <SmartImage
              src={book.coverImage}
              alt={`Cover of ${book.name} by ${book.author}`}
              width={300}
              height={450}
              className="w-full h-auto object-cover max-h-[50vh]"
            />
          </div>
        )}
        
        <div className="book-detail-modal__content">
          {book.glyph && (
            <div className="book-detail-modal__glyph text-4xl mb-4 text-center">
              {book.glyph}
            </div>
          )}
          
        <h2 className="book-detail-modal__title font-times-triplex-italic text-white mb-3">
          {book.name}
          {bookIndex !== undefined && (
            <span className="book-detail-modal__title-number font-futura-regular text-white">
              {" "}#{bookIndex + 1}
            </span>
          )}
        </h2>
          
          <p className="book-detail-modal__author font-times-duplex text-white mb-2">
            {book.author}
          </p>
          
          {book.date && (
            <p className="book-detail-modal__date font-times-regular text-white/70 mb-4">
              {book.date}
            </p>
          )}
          
          {book.note && (
            <p className="book-detail-modal__note font-times-italic text-white/60">
              {book.note}
            </p>
          )}
        </div>
        
        <button
          onClick={onClose}
          className="book-detail-modal__close mt-6 px-4 py-2 border border-white/30 hover:bg-white hover:text-black transition font-futura-triplex-regular cursor-pointer w-full"
          type="button"
        >
          CLOSE
        </button>
      </div>
    </Modal>
  );
}

