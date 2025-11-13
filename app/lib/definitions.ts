// app/lib/definitions.ts

export type Project = {
  slug: string;
  title: string;
  year?: number;
  component: string;
};

export type Musing = {
  slug: string;
  title: string;
  type?: string;
  year?: number;
  component: string;
};

export type Course = {
  slug: string;
  title: string;
  year?: number;
  description?: string;
  component: string;
};

export type ElementKind = "project" | "musing" | "teaching" | "page";

export type RoomElement = {
  kind: ElementKind;
  slug: string;
  title: string;
  year?: number;
  type?: string;
};

export type Room = {
  id: number;
  name: string;
  elements: RoomElement[];
};

export type AboutItem = {
  slug: string;
  title: string;
  component: string;
};

// --- Crawl Space Types ---

export type CrawlNodeId = string;

export type CrawlBlock =
  | { kind: "text"; prose: string }
  | { kind: "image"; src: string; alt?: string; caption?: string }
  | { kind: "video"; src: string; poster?: string }
  | { kind: "audio"; src: string }
  | { kind: "pdf"; src: string }
  | { kind: "link"; href: string; label?: string }
  | { kind: "iframe"; src: string; title?: string }
  | { kind: "component"; name: string };

export type CrawlNode = {
  id: CrawlNodeId;
  title?: string;
  blocks: CrawlBlock[];
  tags?: string[];
  initialPos?: { x: number; y: number };
  // Optional thumbnail image to render inside the node bubble
  thumbnailSrc?: string;
  // Optional emphasis for core sources
  headwaters?: boolean;
  // Optional size hint for node bubble
  size?: "sm" | "md" | "lg";
  // Optional creator-defined Unicode/icon to render at center (when no thumbnail)
  icon?: string;
};

export type CrawlEdge = {
  from: CrawlNodeId;
  to: CrawlNodeId;
};

export type CrawlSpaceGraph = {
  nodes: CrawlNode[];
  edges: CrawlEdge[];
};

// --- Graph Visualization Types ---

export type GraphNode = {
  id: string;
  name: string;
  x?: number;
  y?: number;
  thumbnailSrc?: string;
  headwaters?: boolean;
  blocks?: CrawlBlock[];
  icon?: string;
  radius: number;
  clusterId?: string;
  clusterCenterX?: number;
  clusterCenterY?: number;
};

export type GraphLink = {
  source: string;
  target: string;
};

export type PositionMetadata = {
  timestamp: number;
  nodeCount: number;
  hasClusterInfo: boolean;
};

// --- Attic Library Types ---

export type Book = {
  name: string;
  author: string;
  date?: string | number;
  glyph?: string; // Unicode glyph
  note?: string;
  coverImage?: string; // Path to cover image (optional)
};

export type BookSpineLayout = {
  height: number; // in pixels
  width: number; // in pixels
  glyphPosition: "top-large" | "bottom-large" | "stripe-top" | "stripe-bottom" | "stripe-both" | "between";
  titleAlignment: "top" | "center" | "bottom";
  authorAlignment: "top" | "center" | "bottom";
  // Two-tier title system
  titleMain: string;
  titleSubtitle?: string;
  hasSubtitle: boolean;
  titleMainFontSize: number;
  titleSubtitleFontSize?: number;
  authorFontSize: number;
  titleFontFamily: "futura-light" | "futura-regular" | "futura-bold" | "times-regular" | "times-italic" | "times-duplex" | "times-bold";
  authorFontFamily: "futura-light" | "futura-regular" | "futura-bold" | "times-regular" | "times-italic" | "times-duplex" | "times-bold";
  // Layout results
  titleMainLines: string[];
  titleSubtitleLines?: string[];
  authorLines: string[];
};
