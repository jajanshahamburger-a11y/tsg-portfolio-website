// app/lib/content/teaching.ts
import type { Course } from '../definitions';

// Single source of truth for Teaching subpages
// Add a course entry; each must specify a component name found in
// app/components/rooms/teaching/ (or .../teaching/components/)
export const courses: Course[] = [
  // Example:
  // { slug: 'intro-to-urbanism', title: 'Intro to Urbanism', year: 2024, component: 'IntroToUrbanism' },
];
