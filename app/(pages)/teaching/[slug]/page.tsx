import SubpageSidebar from "@/app/components/navigation/SubpageSidebar";
import { getCourseBySlug, getCourseSlugs } from "@/app/lib/data";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course?.component) return notFound();
  const { default: Component } = await import(
    `@/app/components/rooms/teaching/components/${course.component}`
  );

  return (
    <div className="content-layout">
      <SubpageSidebar roomId={5} />
      <main className="content-main">
        <Component />
      </main>
    </div>
  );
}

export function generateStaticParams() {
  return getCourseSlugs().map((slug) => ({ slug }));
}
