// app/lib/content/musings.ts
import type { Musing } from "../definitions";

// Single source of truth for musings
// - Add a new object to this array to create a new musing page
// - Optional `component` is the component name found in
//   `app/components/rooms/musings/components/`
export const musings: Musing[] = [
  { slug: "change-is-a-place", title: "Change is a Place: Black Landscapes", type: "ESSAY", component: "ChangeIsAPlace" },
  { slug: "chronotopophobias", title: "Chronotopophobias", type: "ESSAY", component: "ChronotopophobiasEssay" },
  { slug: "landscrapes", title: "Landscrapes", type: "ESSAY", component: "Landscrapes" },
  { slug: "theres-something-in-the-water", title: "There's Something In the Water", type: "ESSAY", component: "TheresSomethingInTheWater" },
];


