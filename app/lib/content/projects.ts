// app/lib/content/projects.ts
import type { Project } from "../definitions";

// Single source of truth for projects
// - Add a new object to this array to create a new project page
// - Optional `component` is the component name found in
//   `app/components/rooms/projects/components/`
export const projects: Project[] = [
  { slug: "say-it-back-to-me", title: "Say it Back to Me", year: 2016, component: "SayItBackToMe" },
  { slug: "black-power-station", title: "Black Power Station", year: 2018, component: "BlackPowerStation" },
  { slug: "neither-one-or-somewhere-inbetween", title: "Neither One or Somewhere In Between", year: 2018, component: "NeitherOneOrSomewhereInBetween" },
  { slug: "salt-water-sweet-water", title: "Salt Water Sweet Water", year: 2019, component: "SaltWaterSweetWater" },
  { slug: "chronotopophobias", title: "Chronotopophobias", year: 2021, component: "Chronotopophobias" },
  { slug: "unvessel", title: "UnVessel", year: 2021, component: "UnVessel" },
  { slug: "dark-and-perfect-memory", title: "Dark and Perfect Memory", year: 2022, component: "DarkAndPerfectMemory" },
  { slug: "magic-mountains-magic-cities", title: "Magic Mountains Magic Cities", year: 2023, component: "MagicMountainsMagicCities" },
];


