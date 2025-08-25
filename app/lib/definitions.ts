// app/lib/definitions.ts

export type Project = {
  slug: string;
  title: string;
  year: number;
  description: string;
  // Add other fields like images, audio, video, etc. as needed
};

export type Musing = {
  title: string;
  // MDX will handle the content, but you can add metadata here
};

export type Course = {
  title: string;
  description: string;
  // Add other fields as needed
};

export type SubElement = {
  title: string;
  href: string;
  year?: number;
  type?: string;
};

export type Room = {
  id: number;
  name: string;
  elements: SubElement[];
};
