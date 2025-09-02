// app/lib/data.ts
import { Room, RoomElement } from "./definitions";

export const navigationData: Room[] = [
  {
    id: 2,
    name: "PROJECTS",
    elements: [
      { kind: "project", slug: "say-it-back-to-me", title: "Say it Back to Me", year: 2016 },
      { kind: "project", slug: "black-power-station", title: "Black Power Station", year: 2018 },
      { kind: "project", slug: "neither-one-or-somewhere-inbetween", title: "Neither One or Somewhere In Between", year: 2018 },
      { kind: "project", slug: "salt-water-sweet-water", title: "Salt Water Sweet Water", year: 2019 },
      { kind: "project", slug: "chronotopophobias", title: "Chronotopophobias", year: 2021 },
      { kind: "project", slug: "unvessel", title: "UnVessel", year: 2021 },
      { kind: "project", slug: "dark-and-perfect-memory", title: "Dark and Perfect Memory", year: 2022 },
      { kind: "project", slug: "magic-mountains-magic-cities", title: "Magic Mountains Magic Cities", year: 2023 },
    ],
  },
  {
    id: 3,
    name: "MUSINGS",
    elements: [
      { kind: "musing", slug: "change-is-a-place", title: "Change is a Place: Black Landscapes", type: "ESSAY" },
      { kind: "musing", slug: "chronotopophobias", title: "Chronotopophobias", type: "ESSAY" },
      { kind: "musing", slug: "landscrapes", title: "Landscrapes", type: "ESSAY" },
      { kind: "musing", slug: "theres-something-in-the-water", title: "There's Something In the Water", type: "ESSAY" },
    ],
  },
  {
    id: 4,
    name: "ABOUT",
    elements: [],
  },
  {
    id: 5,
    name: "TEACHING",
    elements: [],
  },
  {
    id: 6,
    name: "CONTACT",
    elements: [],
  },
];

// Build hrefs in one place so UIs do not hardcode paths
export function elementHref(el: RoomElement): string {
  switch (el.kind) {
    case "project":
      return `/projects/${el.slug}`;
    case "musing":
      return `/musings/${el.slug}`;
    case "teaching":
      return `/teaching/${el.slug}`;
    case "page":
      return `/${el.slug}`;
    default:
      return "#";
  }
}

// --- Derived getters ---
export function getProjects() {
  const projectsRoom = navigationData.find((r) => r.id === 2);
  if (!projectsRoom) return [] as { slug: string; title: string; year?: number }[];
  return projectsRoom.elements
    .filter((e) => e.kind === "project")
    .map((e) => ({ slug: e.slug, title: e.title, year: e.year }));
}

export function getProjectBySlug(slug: string) {
  return getProjects().find((p) => p.slug === slug);
}

export function getProjectSlugs() {
  return getProjects().map((p) => p.slug);
}

export function getMusings() {
  const musingsRoom = navigationData.find((r) => r.id === 3);
  if (!musingsRoom) return [] as { slug: string; title: string; year?: number; type?: string }[];
  return musingsRoom.elements
    .filter((e) => e.kind === "musing")
    .map((e) => ({ slug: e.slug, title: e.title, year: e.year, type: e.type }));
}

export function getMusingBySlug(slug: string) {
  return getMusings().find((m) => m.slug === slug);
}

export function getMusingSlugs() {
  return getMusings().map((m) => m.slug);
}
