// app/lib/definitions.ts

export type Project = {
  title: string;
  description: string;
  // Add other fields like images, audio, video, etc. as needed
  component?: React.ComponentType; // For projects with unique structures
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
