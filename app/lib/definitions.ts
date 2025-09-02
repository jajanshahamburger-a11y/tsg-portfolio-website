// app/lib/definitions.ts

export type Project = {
  slug: string;
  title: string;
  year?: number;
};

export type Musing = {
  slug: string;
  title: string;
  type?: string;
  year?: number;
};

export type Course = {
  slug: string;
  title: string;
  year?: number;
  description?: string;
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
