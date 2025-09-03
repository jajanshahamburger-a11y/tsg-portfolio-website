// app/lib/definitions.ts

export type Project = {
  slug: string;
  title: string;
  year?: number;
  // Required component name in the corresponding components directory
  component: string;
};

export type Musing = {
  slug: string;
  title: string;
  type?: string;
  year?: number;
  // Required component name in the corresponding components directory
  component: string;
};

export type Course = {
  slug: string;
  title: string;
  year?: number;
  description?: string;
  component: string;
};

export type ElementKind = "project" | "musing" | "teaching" | "page";

export type RoomElement = {
  kind: ElementKind;
  slug: string;
  title: string;
  year?: number;
  type?: string;
};

export type Room = {
  id: number;
  name: string;
  elements: RoomElement[];
};

export type AboutItem = {
  slug: string;
  title: string;
  component: string;
};

export type ContactItem = {
  slug: string;
  title: string;
  component: string;
};
