// app/(pages)/projects/[slug]/page.tsx
import SubpageSidebar from "@/app/components/navigation/SubpageSidebar";
import { getProjectBySlug, getProjectSlugs } from "@/app/lib/data";
import { notFound } from "next/navigation";
import { projects } from "@/app/lib/content/projects";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return notFound();

  const manifest = projects.find((p) => p.slug === project.slug);
  if (!manifest?.component) return notFound();
  const { default: CustomComponent } = await import(
    `@/app/components/rooms/projects/components/${manifest.component}`
  );

  return (
    <div className="content-layout">
      <SubpageSidebar roomId={2} />
      <main className="content-main">
        <CustomComponent />
      </main>
    </div>
  );
}

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}
