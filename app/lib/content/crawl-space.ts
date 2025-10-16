// app/lib/content/crawl-space.ts
import type { CrawlSpaceGraph } from "../definitions";

/**
 * ****************** CRAWL SPACE GRAPH MANIFEST *****************************************************
 *
 * types live in `app/lib/definitions.ts`.
 *
 * ↪ terminology 
 *    - node: a bublle on the graph — clicking on it opens a modal with its 'blocks'.
 *    - edge: a directional connection `{ from, to }` shown as a link line on the graph.
 *    - block: a content unit rendered inside a node's modal (text, image, video, etc.) in the order they're listed.
 *
 * ↪ node fields (type: `CrawlNode`)
 *    - id: a unique identifier for the node (no spaces) (‼️ required ‼️)
 *    - title?: a string (shown in tooltip; for `headwaters` nodes also shown as an all-caps label)
 *    - headwaters?: true / false (determines if the node is a headwaters node)
 * 
 *    - blocks: ordered; determines what is rendered in the node's modal (‼️ required ‼️)
 * 
 *    - thumbnailSrc?: string of image path (optional image for thumbnail)
 *    - size?: "sm" | "md" | "lg" (optional size hint for node radius)
 *    - icon?: string (optional icon glyph (unicode or custom))
 *
 * ↪ edge fields (type: `CrawlEdge`)
 *    - { from: CrawlNodeId; to: CrawlNodeId } defines a directional relationship (upstream → downstream)
 *
 * ↪ node blocks !! ‼️ required ‼️ (type: `CrawlBlock`)
 * 
 *    - { kind: "text", prose: string }
 *
 *    - { kind: "image", src: string of image path; alt?: string; caption?: string }
 *
 *    - { kind: "video", src: string of video path; poster?: string }
 *
 *    - { kind: "audio", src: string of audio path }
 *
 *    - { kind: "pdf", src: string of pdf path }
 *
 *    - { kind: "link", href: string of link; label?: string }
 *
 *    - { kind: "iframe", src: string of iframe link; title?: string }
 *
 *    - { kind: "component", name: string }
 *    This is in case we want to render a custom component in the node's modal.
 * 
 * ***************************************************************************************************
 */

export const crawlSpace: CrawlSpaceGraph = {
  nodes: [
    {
      id: "green",
      title: "green",
      blocks: [
        { kind: "text", prose: "To make a prairie it takes a clover and one bee, One clover, and a bee. And revery. The revery alone will do, If bees are few." },
      ],
      headwaters: true,
      thumbnailSrc: "/crawl-space/images/thumbnails/clover.png",
    },
    {
      id: "bat",
      title: "bat",
      blocks: [
        { kind: "text", prose: "To make a prairie it takes a clover and one bee, One clover, and a bee. And revery. The revery alone will do, If bees are few." },
      ],
      headwaters: true,
      thumbnailSrc: "/crawl-space/images/thumbnails/clover.png",
    },
    {
      id: "green1",
      title: "a field of grass",
      blocks: [
        { kind: "image", src: "/crawl-space/images/green1.jpg" },
      ],
      thumbnailSrc: "/crawl-space/images/green1.jpg",
    },
    {
      id: "green2",
      title: "a field of clover",
      blocks: [
        { kind: "image", src: "/crawl-space/images/green2.jpg" },
      ],
      size: "lg",
      thumbnailSrc: "/crawl-space/images/green2.jpg",
    },
    {
      id: "green3",
      title: "a tennis court",
      blocks: [
        { kind: "text", prose: "pong pong pong" },
        { kind: "image", src: "/crawl-space/images/green3.jpg" },
      ],
      size: "lg",
      thumbnailSrc: "/crawl-space/images/green3.jpg",
    },
    {
      id: "onion",
      title: "a red onion",
      blocks: [
        { kind: "text", prose: "hurts when you cut it" },
        { kind: "image", src: "/crawl-space/images/thumbnails/onion.png" },
      ],
      headwaters: true,
      thumbnailSrc: "/crawl-space/images/thumbnails/onion.png",
    },
    {
      id: "cookie",
      title: "baked goods",
      blocks: [
        { kind: "text", prose: "yummy" },
        { kind: "image", src: "/crawl-space/images/thumbnails/cookie.png" },
      ],
      headwaters: true,
      thumbnailSrc: "/crawl-space/images/thumbnails/cookie.png",
    },
    {
      id: "cookie-recipe",
      title: "cookie recipe",
      blocks: [
        { kind: "text", prose: "1 cup flour, 1 cup sugar, 1 cup butter, 1 cup chocolate chips" },
      ],
      icon: "Fe",
    },
    {
      id: "cookie-recipe2",
      title: "cookie recipe 2",
      blocks: [
        { kind: "text", prose: "1 cup flour, 1 cup sugar, 1 cup butter, 1 cup chocolate chips" },
      ],
      size: "lg",
      icon: "⛲︎",
    },
    {
      id: "cookie-recipe3",
      title: "cookie recipe 3",
      blocks: [
        { kind: "text", prose: "1 cup flour, 1 cup sugar, 1 cup butter, 1 cup chocolate chips" },
      ],
      icon: "⏳︎",
    },
    {
      id: "cookie-recipe4",
      title: "cookie recipe 4",
      blocks: [
        { kind: "text", prose: "1 cup flour, 1 cup sugar, 1 cup butter, 1 cup chocolate chips" },
      ],
      icon: "⏲︎",
    },
    {
      id: "melonpan",
      title: "melonpan",
      blocks: [
        { kind: "image", src: "/crawl-space/images/thumbnails/melonpan.png" },
      ],
      thumbnailSrc: "/crawl-space/images/thumbnails/melonpan.png",

    },

  ],
  edges: [
    { from: "green", to: "green1" },
    { from: "green", to: "green2" },
    { from: "green", to: "green3" },
    { from: "green1", to: "green2" },

    { from: "cookie", to: "cookie-recipe" },
    { from: "cookie", to: "melonpan" },
    { from: "cookie-recipe", to: "cookie-recipe2" },
    { from: "cookie-recipe2", to: "cookie-recipe3" },
    { from: "cookie-recipe2", to: "cookie-recipe4" },
    { from: "cookie-recipe4", to: "onion" },
    { from: "bat", to: "green"}


  ],
};
