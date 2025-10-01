// app/lib/content/teaching.ts
import type { Course } from '../definitions';

// Single source of truth for Teaching subpages
// Add a course entry; each must specify a component name found in
// app/components/rooms/teaching/ (or .../teaching/components/)
export const courses: Course[] = [
  { slug: "river-gulf-ocean", title: "The River, the Gulf, and theOcean", year: 2022, component: "RiverGulfOcean" },
];
