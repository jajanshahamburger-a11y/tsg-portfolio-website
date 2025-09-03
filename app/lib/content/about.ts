// app/lib/content/about.ts
import type { AboutItem } from "../definitions";

// Single source of truth for About subpages
// Add items here; each must specify a component name found in
// app/components/rooms/about/ (or .../about/components/)
export const aboutItems: AboutItem[] = [
  { slug: "cv", title: "Curriculum Vitae", component: "CV" },
];


