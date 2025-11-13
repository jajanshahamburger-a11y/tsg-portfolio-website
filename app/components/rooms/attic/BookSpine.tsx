// app/components/rooms/attic/BookSpine.tsx
"use client";

import type { Book, BookSpineLayout } from "@/app/lib/definitions";
import { generateGlyphStripe } from "@/app/lib/atticUtils";

interface BookSpineProps {
  book: Book;
  layout: BookSpineLayout;
  onHover: () => void;
  onLeave: () => void;
}

export default function BookSpine({
  book,
  layout,
  onHover,
  onLeave,
}: BookSpineProps) {
  // All books are black with white text and white border
  const backgroundColor = "#000000";
  const textColor = "#ffffff";
  
  // Determine if title/author should be uppercase based on font family
  const titleIsFutura = layout.titleFontFamily.startsWith("futura");
  const authorIsFutura = layout.authorFontFamily.startsWith("futura");
  
  // Check if main title is short (for stacked text)
  const isShortTitle = layout.titleMain.length <= 10;
  
  const renderGlyph = () => {
    if (!book.glyph) return null;
    
    const glyphSizeLarge = 40; // Larger for singular glyphs
    const glyphSizeBetween = 36; // Slightly smaller for between position
    
    switch (layout.glyphPosition) {
      case "top-large":
        return (
          <div className="book-spine__glyph-large book-spine__glyph-top" style={{ fontSize: glyphSizeLarge }}>
            {book.glyph}
          </div>
        );
      case "bottom-large":
        return (
          <div className="book-spine__glyph-large book-spine__glyph-bottom" style={{ fontSize: glyphSizeLarge }}>
            {book.glyph}
          </div>
        );
      case "stripe-top":
        return (
          <div className="book-spine__glyph-stripe book-spine__glyph-stripe-top" style={{ fontSize: 12 }}>
            {generateGlyphStripe(book.glyph, layout.width, 12)}
          </div>
        );
      case "stripe-bottom":
        return (
          <div className="book-spine__glyph-stripe book-spine__glyph-stripe-bottom" style={{ fontSize: 12 }}>
            {generateGlyphStripe(book.glyph, layout.width, 12)}
          </div>
        );
      case "stripe-both":
        return (
          <>
            <div className="book-spine__glyph-stripe book-spine__glyph-stripe-top" style={{ fontSize: 12 }}>
              {generateGlyphStripe(book.glyph, layout.width, 12)}
            </div>
            <div className="book-spine__glyph-stripe book-spine__glyph-stripe-bottom" style={{ fontSize: 12 }}>
              {generateGlyphStripe(book.glyph, layout.width, 12)}
            </div>
          </>
        );
      case "between":
        return (
          <div className="book-spine__glyph-between" style={{ fontSize: glyphSizeBetween }}>
            {book.glyph}
          </div>
        );
      default:
        return null;
    }
  };
  
  const shouldRenderGlyphOutside = layout.glyphPosition !== "between";
  
  return (
    <div
      className="book-spine"
      style={{
        height: `${layout.height}px`,
        width: `${layout.width}px`,
        backgroundColor,
        color: textColor,
        border: "1px solid var(--color-white)",
      }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {shouldRenderGlyphOutside && renderGlyph()}
      
      <div 
        className="book-spine__content"
        style={{
          paddingTop: book.glyph && layout.glyphPosition === "top-large" ? "70px" : undefined,
          paddingBottom: book.glyph && layout.glyphPosition === "bottom-large" ? "70px" : undefined,
        }}
      >
        {/* Main Title */}
        <div
          className={`book-spine__title ${isShortTitle ? "book-spine--stacked-text" : "book-spine--vertical-text"} book-spine--${layout.titleFontFamily}`}
          style={{
            fontSize: `${layout.titleMainFontSize}px`,
            alignItems: "center",
            ...(layout.titleAlignment === "top" ? { marginTop: 0, marginBottom: "auto" } : {}),
            ...(layout.titleAlignment === "bottom" ? { marginTop: "auto", marginBottom: 0 } : {}),
            ...(layout.titleAlignment === "center" ? { marginTop: "auto", marginBottom: "auto" } : {}),
          }}
        >
          {isShortTitle ? (
            layout.titleMainLines.map((char, i) => (
              <span key={i}>{char === " " ? "\u00A0" : char.toUpperCase()}</span>
            ))
          ) : (
            layout.titleMainLines.map((line, i) => (
              <span key={i}>{titleIsFutura ? line.toUpperCase() : line}</span>
            ))
          )}
        </div>
        
        {/* Subtitle (if exists) */}
        {layout.hasSubtitle && layout.titleSubtitleLines && layout.titleSubtitleFontSize && (
          <div
            className={`book-spine__title-subtitle book-spine--vertical-text book-spine--${layout.titleFontFamily}`}
            style={{
              fontSize: `${layout.titleSubtitleFontSize}px`,
              alignItems: "center",
              marginTop: "var(--space-xs)",
              ...(layout.titleAlignment === "top" ? { marginTop: "var(--space-xs)", marginBottom: "auto" } : {}),
              ...(layout.titleAlignment === "bottom" ? { marginTop: "auto", marginBottom: 0 } : {}),
              ...(layout.titleAlignment === "center" ? { marginTop: "var(--space-xs)", marginBottom: "auto" } : {}),
            }}
          >
            {layout.titleSubtitleLines.map((line, i) => (
              <span key={i}>{titleIsFutura ? line.toUpperCase() : line}</span>
            ))}
          </div>
        )}
        
        {layout.glyphPosition === "between" && renderGlyph()}
        
        {/* Author */}
        <div
          className={`book-spine__author book-spine--vertical-text book-spine--${layout.authorFontFamily}`}
          style={{
            fontSize: `${layout.authorFontSize}px`,
            alignItems: "center",
            ...(layout.authorAlignment === "top" ? { marginTop: 0, marginBottom: "auto" } : {}),
            ...(layout.authorAlignment === "bottom" ? { marginTop: "auto", marginBottom: 0 } : {}),
            ...(layout.authorAlignment === "center" ? { marginTop: "auto", marginBottom: "auto" } : {}),
          }}
        >
          {layout.authorLines.map((line, i) => (
            <span key={i}>{authorIsFutura ? line.toUpperCase() : line}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
