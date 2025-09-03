import SubpageSidebar from "@/app/components/navigation/SubpageSidebar";
import { getContactItems } from "@/app/lib/data";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const item = getContactItems().find((c) => c.slug === slug);
  if (!item?.component) return notFound();
  const { default: Component } = await import(
    `@/app/components/rooms/contact/components/${item.component}`
  );

  return (
    <div className="flex min-h-screen bg-white">
      <SubpageSidebar roomId={6} />
      <main className="w-2/3 min-h-screen bg-white text-black p-10">
        <Component />
      </main>
    </div>
  );
}

export function generateStaticParams() {
  return getContactItems().map((c) => ({ slug: c.slug }));
}
