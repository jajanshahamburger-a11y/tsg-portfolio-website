// app/lib/atticUtils.ts
import type { Book, BookSpineLayout } from "./definitions";

const LAYOUT_VERSION = "1";
const LS_VERSION_KEY = "attic-layout-version";
const MIN_FONT_SIZE = 16; // Enforced minimum for readability

/**
 * Generate stable ID from book name and author
 */
export function getBookId(book: Book): string {
  return `${book.name}-${book.author}`.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

/**
 * Detect if a color is light or dark for text contrast
 */
export function detectColorLightness(color: string): "light" | "dark" {
  if (!color) return "dark";
  
  // Handle named colors
  const namedColors: Record<string, string> = {
    white: "#ffffff",
    black: "#000000",
    red: "#ff0000",
    blue: "#0000ff",
    green: "#008000",
    yellow: "#ffff00",
    orange: "#ffa500",
    purple: "#800080",
    pink: "#ffc0cb",
    gray: "#808080",
    grey: "#808080",
  };
  
  let hex = color.toLowerCase().trim();
  if (namedColors[hex]) {
    hex = namedColors[hex];
  }
  
  // Convert hex to RGB
  let r: number, g: number, b: number;
  if (hex.startsWith("#")) {
    hex = hex.slice(1);
    if (hex.length === 3) {
      r = parseInt(hex[0] + hex[0], 16);
      g = parseInt(hex[1] + hex[1], 16);
      b = parseInt(hex[2] + hex[2], 16);
    } else {
      r = parseInt(hex.slice(0, 2), 16);
      g = parseInt(hex.slice(2, 4), 16);
      b = parseInt(hex.slice(4, 6), 16);
    }
  } else if (hex.startsWith("rgb")) {
    const matches = hex.match(/\d+/g);
    if (matches && matches.length >= 3) {
      r = parseInt(matches[0]);
      g = parseInt(matches[1]);
      b = parseInt(matches[2]);
    } else {
      return "dark";
    }
  } else {
    return "dark";
  }
  
  // Calculate relative luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? "light" : "dark";
}

/**
 * Parse title into main title and optional subtitle (split on colon)
 */
export function parseTitleWithSubtitle(title: string): { main: string; subtitle?: string } {
  const colonIndex = title.indexOf(":");
  if (colonIndex > 0 && colonIndex < title.length - 1) {
    return {
      main: title.substring(0, colonIndex).trim(),
      subtitle: title.substring(colonIndex + 1).trim(),
    };
  }
  return { main: title };
}

/**
 * Generate random base font size for style variation
 * Titles: 20-30px, Authors: 15-20px
 */
function generateRandomBaseFontSize(isTitle: boolean): number {
  if (isTitle) {
    return Math.floor(Math.random() * 11) + 30; // 20-30
  }
  return Math.floor(Math.random() * 6) + 20; // 15-20
}

/**
 * Calculate smart font size: random base + length-based adjustment
 * Formula: baseSize * (1 - lengthPenalty), clamped to MIN_FONT_SIZE
 */
function calculateSmartFontSize(
  text: string,
  baseRandomSize: number,
  isSubtitle: boolean = false
): number {
  const textLength = text.length;
  
  // Length penalty: longer text gets smaller font
  // Max penalty is 30% reduction for very long text (>60 chars) - less aggressive
  const lengthPenalty = Math.min(textLength / 60, 0.3);
  
  // Subtitle is 80% of main title size (but never below MIN_FONT_SIZE)
  let calculatedSize = baseRandomSize * (1 - lengthPenalty);
  
  if (isSubtitle) {
    calculatedSize = calculatedSize * 0.8;
  }
  
  // Enforce minimum
  return Math.max(calculatedSize, MIN_FONT_SIZE);
}

/**
 * Break text into lines respecting word boundaries
 * Ensures ALL characters are preserved
 */
function breakTextIntoLines(text: string, maxCharsPerLine: number): string[] {
  if (maxCharsPerLine <= 0) {
    return [text];
  }
  
  const words = text.split(" ");
  const lines: string[] = [];
  let currentLine = "";
  
  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    
    if (testLine.length <= maxCharsPerLine) {
      currentLine = testLine;
    } else {
      if (currentLine) {
        lines.push(currentLine);
      }
      
      // If word itself is longer than max, break it
      if (word.length > maxCharsPerLine) {
        let remaining = word;
        while (remaining.length > maxCharsPerLine) {
          lines.push(remaining.substring(0, maxCharsPerLine));
          remaining = remaining.substring(maxCharsPerLine);
        }
        currentLine = remaining;
      } else {
        currentLine = word;
      }
    }
  }
  
  if (currentLine) {
    lines.push(currentLine);
  }
  
  // Safety check: ensure we preserved all text
  const originalText = text.replace(/\s+/g, " ").trim();
  const reconstructed = lines.join(" ").replace(/\s+/g, " ").trim();
  
  if (reconstructed !== originalText) {
    console.warn("Text was lost during line breaking:", { originalText, reconstructed });
    return [text];
  }
  
  return lines.length > 0 ? lines : [text];
}

/**
 * Calculate text layout for vertical text on book spines
 * Uses writing-mode: vertical-rl
 * Returns fontSize, lines, and whether it fits
 */
export function calculateTextLayoutV2(
  text: string,
  availableHeight: number,
  availableWidth: number,
  targetFontSize: number,
  isVertical: boolean = true
): { fontSize: number; lines: string[]; fits: boolean } {
  if (!isVertical) {
    // Stacked text (one char per line) - for very short titles
    const charCount = text.length;
    const lineHeightMultiplier = 1.3;
    const calculatedSize = (availableHeight / charCount) / lineHeightMultiplier;
    const fontSize = Math.max(MIN_FONT_SIZE, Math.min(calculatedSize, availableWidth * 0.85));
    
    return {
      fontSize,
      lines: text.split("").filter(c => c.trim() || c === " "),
      fits: fontSize >= MIN_FONT_SIZE,
    };
  }
  
  // Vertical text using writing-mode: vertical-rl
  // Spine WIDTH (narrow) = vertical space = limits characters per column
  // Spine HEIGHT (tall) = horizontal space = limits number of columns
  
  const charHeightRatio = 0.7; // Character height in vertical mode
  const columnSpacing = 1.5; // Horizontal space between columns
  
  // Try target font size first
  let testSize = Math.max(targetFontSize, MIN_FONT_SIZE);
  let bestFit = { fontSize: testSize, lines: [text], fits: false };
  
  // Try progressively smaller sizes if needed (but never below MIN_FONT_SIZE)
  const sizesToTry = [testSize];
  if (testSize > MIN_FONT_SIZE) {
    // Add intermediate sizes down to minimum
    for (let s = testSize - 1; s >= MIN_FONT_SIZE; s -= 0.5) {
      sizesToTry.push(s);
    }
  }
  
  for (const testFontSize of sizesToTry) {
    const charHeight = testFontSize * charHeightRatio;
    const maxCharsPerColumn = Math.floor(availableWidth / charHeight);
    
    if (maxCharsPerColumn <= 0) continue;
    
    // Break text into columns
    const columns = breakTextIntoLines(text, maxCharsPerColumn);
    
    // Verify no text was lost
    const totalChars = columns.join("").replace(/\s+/g, "").length;
    const originalChars = text.replace(/\s+/g, "").length;
    if (totalChars < originalChars) {
      continue;
    }
    
    // Check if all columns fit horizontally
    const columnWidth = testFontSize * columnSpacing;
    const totalWidth = columns.length * columnWidth;
    
    // Use 90% buffer for safety
    if (totalWidth <= availableHeight * 0.9) {
      bestFit = {
        fontSize: testFontSize,
        lines: columns,
        fits: true,
      };
      break; // Found a fit, use it
    }
  }
  
  // Fallback: if still doesn't fit at MIN_FONT_SIZE, use aggressive breaking
  if (!bestFit.fits && bestFit.fontSize === MIN_FONT_SIZE) {
    const charHeight = MIN_FONT_SIZE * charHeightRatio;
    const maxCharsPerColumn = Math.floor(availableWidth / charHeight);
    
    if (maxCharsPerColumn > 0) {
      // More aggressive: tighter spacing, use more of available space
      const aggressiveSpacing = 1.2;
      const columns = breakTextIntoLines(text, maxCharsPerColumn);
      const totalChars = columns.join("").replace(/\s+/g, "").length;
      const originalChars = text.replace(/\s+/g, "").length;
      
      if (totalChars >= originalChars) {
        const columnWidth = MIN_FONT_SIZE * aggressiveSpacing;
        const totalWidth = columns.length * columnWidth;
        
        if (totalWidth <= availableHeight * 0.98) {
          bestFit = {
            fontSize: MIN_FONT_SIZE,
            lines: columns,
            fits: true,
          };
        } else {
          // Last resort: truncate last line with ellipsis
          const maxColumns = Math.floor((availableHeight * 0.98) / columnWidth);
          if (maxColumns > 0) {
            const truncatedColumns = columns.slice(0, maxColumns);
            if (truncatedColumns.length < columns.length) {
              // Add ellipsis to last line if truncated
              const lastLine = truncatedColumns[truncatedColumns.length - 1];
              if (lastLine.length > 3) {
                truncatedColumns[truncatedColumns.length - 1] = lastLine.slice(0, -3) + "...";
              }
            }
            bestFit = {
              fontSize: MIN_FONT_SIZE,
              lines: truncatedColumns,
              fits: true,
            };
          }
        }
      }
    }
  }
  
  return bestFit;
}

/**
 * Generate random dimensions within specified ranges
 */
function getRandomDimensions(): { height: number; width: number } {
  const viewportHeight = typeof window !== "undefined" ? window.innerHeight : 800;
  const minHeight = Math.floor(viewportHeight * 0.75);
  const maxHeight = Math.floor(viewportHeight * 0.95);
  const height = Math.floor(Math.random() * (maxHeight - minHeight + 1)) + minHeight;
  
  const minWidth = 40;
  const maxWidth = 120;
  const width = Math.floor(Math.random() * (maxWidth - minWidth + 1)) + minWidth;
  
  return { height, width };
}

/**
 * Get random glyph position
 */
function getRandomGlyphPosition(): BookSpineLayout["glyphPosition"] {
  const positions: BookSpineLayout["glyphPosition"][] = [
    "top-large",
    "bottom-large",
    "stripe-top",
    "stripe-bottom",
    "stripe-both",
    "between",
  ];
  return positions[Math.floor(Math.random() * positions.length)];
}

/**
 * Get random text alignment
 */
function getRandomAlignment(): "top" | "center" | "bottom" {
  const alignments: ("top" | "center" | "bottom")[] = ["top", "center", "bottom"];
  return alignments[Math.floor(Math.random() * alignments.length)];
}

/**
 * Get random font family
 */
function getRandomFontFamily(): BookSpineLayout["titleFontFamily"] {
  const fonts: BookSpineLayout["titleFontFamily"][] = [
    "futura-light",
    "futura-regular",
    "futura-bold",
    "times-regular",
    "times-italic",
    "times-duplex",
    "times-bold",
  ];
  return fonts[Math.floor(Math.random() * fonts.length)];
}

/**
 * Generate glyph stripe pattern
 */
export function generateGlyphStripe(glyph: string, width: number, fontSize: number): string {
  const charWidth = fontSize * 0.8;
  const count = Math.floor(width / charWidth);
  return glyph.repeat(Math.max(1, count));
}

/**
 * Get or generate book layout from localStorage or create new random one
 */
export function getOrGenerateBookLayout(book: Book): BookSpineLayout {
  if (typeof window === "undefined") {
    // SSR fallback
    const { main, subtitle } = parseTitleWithSubtitle(book.name);
    return {
      height: 600,
      width: 60,
      glyphPosition: "top-large",
      titleAlignment: "center",
      authorAlignment: "center",
      titleMain: main,
      titleSubtitle: subtitle,
      hasSubtitle: !!subtitle,
      titleMainFontSize: 16,
      titleSubtitleFontSize: subtitle ? 13 : undefined,
      authorFontSize: 13,
      titleFontFamily: "futura-regular",
      authorFontFamily: "times-duplex",
      titleMainLines: [main],
      titleSubtitleLines: subtitle ? [subtitle] : undefined,
      authorLines: [book.author],
    };
  }
  
  const bookId = getBookId(book);
  const storageKey = `attic-book-layout-${bookId}`;
  
  try {
    // Check version
    const savedVersion = localStorage.getItem(LS_VERSION_KEY);
    if (savedVersion !== LAYOUT_VERSION) {
      // Version mismatch - clear old data
      localStorage.removeItem(storageKey);
      localStorage.setItem(LS_VERSION_KEY, LAYOUT_VERSION);
    } else {
      // Try to load cached layout
      const cached = localStorage.getItem(storageKey);
      if (cached) {
        const parsed = JSON.parse(cached) as BookSpineLayout;
        // Validate structure has all required fields
        if (
          parsed.height &&
          parsed.width &&
          parsed.glyphPosition &&
          parsed.titleAlignment &&
          parsed.authorAlignment &&
          parsed.titleMain &&
          parsed.titleMainFontSize &&
          parsed.authorFontSize &&
          parsed.titleFontFamily &&
          parsed.authorFontFamily &&
          parsed.titleMainLines &&
          parsed.authorLines
        ) {
          return parsed;
        }
      }
    }
  } catch (e) {
    // If localStorage fails, continue to generate new layout
  }
  
  // Generate new random layout
  const { height, width } = getRandomDimensions();
  const glyphPosition = getRandomGlyphPosition();
  const titleAlignment = getRandomAlignment();
  const authorAlignment = getRandomAlignment();
  const titleFontFamily = getRandomFontFamily();
  const authorFontFamily = getRandomFontFamily();
  
  // Parse title for subtitle
  const { main, subtitle } = parseTitleWithSubtitle(book.name);
  const hasSubtitle = !!subtitle;
  
  // Calculate available space (accounting for glyphs)
  const padding = 20;
  const glyphSpace = book.glyph && (glyphPosition === "top-large" || glyphPosition === "bottom-large") 
    ? 80 
    : (book.glyph && glyphPosition === "between" 
      ? 60 
      : (book.glyph && (glyphPosition === "stripe-top" || glyphPosition === "stripe-bottom" || glyphPosition === "stripe-both") 
        ? 30 
        : 0));
  const availableHeight = height - padding * 2 - glyphSpace;
  const availableWidth = width - padding * 2;
  
  // Generate random base font sizes for style variation
  const titleBaseSize = generateRandomBaseFontSize(true);
  const authorBaseSize = generateRandomBaseFontSize(false);
  
  // Calculate smart font sizes
  const titleMainFontSize = calculateSmartFontSize(main, titleBaseSize, false);
  const titleSubtitleFontSize = subtitle ? calculateSmartFontSize(subtitle, titleMainFontSize, true) : undefined;
  const authorFontSize = calculateSmartFontSize(book.author, authorBaseSize, false);
  
  // Calculate layouts
  const isShortTitle = main.length <= 10;
  const titleMainLayout = calculateTextLayoutV2(
    main,
    availableHeight,
    availableWidth,
    titleMainFontSize,
    !isShortTitle
  );
  
  let titleSubtitleLayout: { fontSize: number; lines: string[]; fits: boolean } | undefined;
  if (subtitle && titleSubtitleFontSize) {
    // For subtitle, use remaining space after main title
    const titleMainHeight = titleMainLayout.lines.length * titleMainLayout.fontSize * 1.5;
    const remainingHeight = Math.max(availableHeight - titleMainHeight - 20, availableHeight * 0.3);
    
    titleSubtitleLayout = calculateTextLayoutV2(
      subtitle,
      remainingHeight,
      availableWidth,
      titleSubtitleFontSize,
      true
    );
  }
  
  const authorLayout = calculateTextLayoutV2(
    book.author,
    availableHeight,
    availableWidth,
    authorFontSize,
    true
  );
  
  const layout: BookSpineLayout = {
    height,
    width,
    glyphPosition,
    titleAlignment,
    authorAlignment,
    titleMain: main,
    titleSubtitle: subtitle,
    hasSubtitle,
    titleMainFontSize: titleMainLayout.fontSize,
    titleSubtitleFontSize: titleSubtitleLayout?.fontSize,
    authorFontSize: authorLayout.fontSize,
    titleFontFamily,
    authorFontFamily,
    titleMainLines: titleMainLayout.lines,
    titleSubtitleLines: titleSubtitleLayout?.lines,
    authorLines: authorLayout.lines,
  };
  
  // Cache the layout
  try {
    localStorage.setItem(storageKey, JSON.stringify(layout));
  } catch (e) {
    // Ignore localStorage errors
  }
  
  return layout;
}
