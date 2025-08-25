// app/components/rooms/projects/GenericProject.tsx
import type { Project } from "@/app/lib/definitions";

type GenericProjectProps = {
  project: Project;
};

export default function GenericProject({ project }: GenericProjectProps) {
  return (
    <article className="prose prose-invert max-w-none">
      <h1 className="font-futura-light uppercase tracking-wide text-4xl mb-2">
        {project.title}
      </h1>
      <p className="text-white/80 font-futura-triplex-regular">
        {project.year}
      </p>
      <p className="font-times-regular text-lg mt-4">{project.description}</p>
    </article>
  );
}
