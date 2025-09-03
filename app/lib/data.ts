// app/lib/data.ts
import { Room, RoomElement } from "./definitions";
import { projects } from "./content/projects";
import { musings } from "./content/musings";
import { courses } from "./content/teaching";
import { aboutItems } from "./content/about";
import { contactItems } from "./content/contact";

export const navigationData: Room[] = [
  {
    id: 2,
    name: "PROJECTS",
    elements: projects.map((p) => ({ kind: "project", slug: p.slug, title: p.title, year: p.year })),
  },
  {
    id: 3,
    name: "MUSINGS",
    elements: musings.map((m) => ({ kind: "musing", slug: m.slug, title: m.title, year: m.year, type: m.type })),
  },
  {
    id: 4,
    name: "ABOUT",
    elements: aboutItems.map((a) => ({ kind: "page", slug: `about/${a.slug}`, title: a.title })),
  },
  {
    id: 5,
    name: "TEACHING",
    elements: courses.map((c) => ({ kind: "teaching", slug: c.slug, title: c.title, year: c.year })),
  },
  {
    id: 6,
    name: "CONTACT",
    elements: contactItems.map((c) => ({ kind: "page", slug: `contact/${c.slug}`, title: c.title })),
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
  return projects.map((p) => ({ slug: p.slug, title: p.title, year: p.year }));
}

export function getProjectBySlug(slug: string) {
  return getProjects().find((p) => p.slug === slug);
}

export function getProjectSlugs() {
  return getProjects().map((p) => p.slug);
}

export function getMusings() {
  return musings.map((m) => ({ slug: m.slug, title: m.title, year: m.year, type: m.type }));
}

export function getMusingBySlug(slug: string) {
  return getMusings().find((m) => m.slug === slug);
}

export function getMusingSlugs() {
  return getMusings().map((m) => m.slug);
}

// ABOUT
export function getAboutItems() {
  return aboutItems;
}

// TEACHING
export function getCourses() {
  return courses.map((c) => ({ slug: c.slug, title: c.title, year: c.year, component: c.component }));
}
export function getCourseBySlug(slug: string) {
  return courses.find((c) => c.slug === slug);
}
export function getCourseSlugs() {
  return courses.map((c) => c.slug);
}

// CONTACT
export function getContactItems() {
  return contactItems;
}
