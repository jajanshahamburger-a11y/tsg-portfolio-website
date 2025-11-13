// app/(pages)/about/page.tsx
import { redirect } from "next/navigation";
import { getAboutItems, elementHref } from "@/app/lib/data";

export default function Page() {
  const aboutItems = getAboutItems();
  if (aboutItems.length > 0) {
    const firstItem = aboutItems[0];
    redirect(elementHref({ kind: "page", slug: `about/${firstItem.slug}`, title: firstItem.title }));
  }
  return null;
}
