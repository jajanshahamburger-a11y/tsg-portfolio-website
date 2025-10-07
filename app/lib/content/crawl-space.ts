// app/lib/content/crawl-space.ts
import type { CrawlSpaceGraph } from "../definitions";

/**
 * crawl space manifest !!!
 *
 * Fields per node:
 * - id: string (must be unique)
 * - title?: string (shown in tooltips; headwaters shows an all-caps label)
 * - blocks: content blocks rendered in the modal
 * - initialPos?: { x, y } optional seeded position in force layout
 * - thumbnailSrc?: string optional circular thumbnail (enlarges node)
 * - headwaters?: boolean draws a halo and always-visible label
 * - icon?: string optional Unicode/icon for non-thumbnail nodes (overrides auto glyph)
 */

export const crawlSpace: CrawlSpaceGraph = {
  nodes: [
    {
      id: "entry",
      title: "boo boo booo booooo booo boo booo",
      blocks: [
        { kind: "text", prose: "Welcome to the crawl space." },
        { kind: "audio", src: "/audio/creak.mp3" },
      ],
      initialPos: { x: 0, y: 0 },
      headwaters: true,
      icon: "✹",
    },
    {
      id: "zampa",
      title: "ddff boo booo booooo booo boo booo",
      blocks: [
        { kind: "text", prose: "Welcome to the crawl space." },
        { kind: "audio", src: "/audio/creak.mp3" },
      ],
      initialPos: { x: 0, y: 0 },
      headwaters: true,
    },
    {
      id: "image-1",
      title: "Image Node",
      blocks: [
        { kind: "image", src: "/musings/change-is-a-place/1.jpeg", alt: "", caption: "A still." },
      ],
      thumbnailSrc: "/musings/change-is-a-place/1.jpeg",
    },
    {
      id: "essay-1",
      title: "Essay Excerpt",
      blocks: [
        { kind: "text", prose: "An excerpt from an essay…" },
        { kind: "link", href: "/musings/landscrapes", label: "Read full" },
      ],
      icon: "✎",
    },
    {
      id: "pdf-1",
      title: "PDF Node",
      blocks: [
        { kind: "pdf", src: "/musings/landscrapes/Landscrape.pdf" },
      ],
    },
    {
      id: "video-1",
      title: "Video Node",
      blocks: [
        { kind: "video", src: "/projects/black-power-station/screen-recording.mp4" },
      ],
    },
    {
      id: "custom-1",
      title: "Custom Component",
      blocks: [
        { kind: "component", name: "Starburst" },
      ],
    },
  ],
  edges: [
    { from: "entry", to: "image-1" },
    { from: "entry", to: "essay-1" },
    { from: "essay-1", to: "pdf-1" },
    { from: "image-1", to: "video-1" },
    { from: "entry", to: "custom-1" },
  ],
};
