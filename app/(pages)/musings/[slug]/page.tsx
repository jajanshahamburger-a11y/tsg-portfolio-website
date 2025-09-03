// app/(pages)/musings/[slug]/page.tsx
import SubpageSidebar from "@/app/components/navigation/SubpageSidebar";
import { getMusingBySlug, getMusingSlugs } from "@/app/lib/data";
import { notFound } from "next/navigation";
import { musings } from "@/app/lib/content/musings";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const musing = getMusingBySlug(slug);
  if (!musing) return notFound();

  const manifest = musings.find((m) => m.slug === musing.slug);
  if (!manifest?.component) return notFound();
  const { default: CustomComponent } = await import(
    `@/app/components/rooms/musings/components/${manifest.component}`
  );

  return (
    <div className="flex min-h-screen bg-white">
      <SubpageSidebar roomId={3} />
      <main className="w-2/3 min-h-screen bg-white text-black p-10">
        <CustomComponent />
      </main>
    </div>
  );
}

export function generateStaticParams() {
  return getMusingSlugs().map((slug) => ({ slug }));
}
