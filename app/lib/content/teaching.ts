// app/lib/content/teaching.ts
import type { Course } from '../definitions';

// Single source of truth for Teaching subpages
// Add a course entry; each must specify a component name found in
// app/components/rooms/teaching/ (or .../teaching/components/)
export const courses: Course[] = [
  {
    slug: "media-cultural-studies-capstone-seminar",
    title: "Media & Cultural Studies Capstone Seminar",
    year: 2025,
    component: "MediaCulturalStudiesCapstoneSeminar",
  },
  {
    slug: "blackness-and-images",
    title: "Blackness and Images",
    year: 2024,
    component: "BlacknessAndImages",
  },
  {
    slug: "culture-power-difference",
    title: "Culture, Power, and Difference",
    year: 2025,
    component: "CulturePowerDifference",
  },
  {
    slug: "black-feminist-visual-thinking-against-erasure",
    title: "Black Feminist Visual Thinking against Erasure",
    year: 2025,
    component: "BlackFeministVisualThinkingAgainstErasure",
  },
];
