import SubpageSidebar from "@/app/components/navigation/SubpageSidebar";
import { getAboutItems } from "@/app/lib/data";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const item = getAboutItems().find((a) => a.slug === slug);
  if (!item?.component) return notFound();
  const { default: Component } = await import(
    `@/app/components/rooms/about/components/${item.component}`
  );

  return (
    <div className="flex min-h-screen bg-white">
      <SubpageSidebar roomId={4} />
      <main className="w-2/3 min-h-screen bg-white text-black p-10">
        <Component />
      </main>
    </div>
  );
}

export function generateStaticParams() {
  return getAboutItems().map((a) => ({ slug: a.slug }));
}
