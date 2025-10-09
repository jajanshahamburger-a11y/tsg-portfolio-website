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
 * - size?: "sm" | "md" | "lg"
 * - headwaters?: boolean draws a halo and always-visible label
 * - icon?: string optional Unicode/icon for non-thumbnail nodes (overrides auto glyph)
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
      icon: "☃︎",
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
  ],
};
