// app/(pages)/musings/page.tsx
import { redirect } from "next/navigation";
import { getMusings, elementHref } from "@/app/lib/data";

export default function Page() {
  const musings = getMusings();
  if (musings.length > 0) {
    const firstMusing = musings[0];
    redirect(elementHref({ kind: "musing", slug: firstMusing.slug, title: firstMusing.title, year: firstMusing.year, type: firstMusing.type }));
  }
  return null;
}
