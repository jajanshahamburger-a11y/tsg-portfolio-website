// app/(pages)/projects/page.tsx
import { redirect } from "next/navigation";
import { getProjects, elementHref } from "@/app/lib/data";

export default function Page() {
  const projects = getProjects();
  if (projects.length > 0) {
    const firstProject = projects[0];
    redirect(elementHref({ kind: "project", slug: firstProject.slug, title: firstProject.title, year: firstProject.year }));
  }
  return null;
}
