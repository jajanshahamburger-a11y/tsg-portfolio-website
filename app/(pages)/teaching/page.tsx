// app/(pages)/teaching/page.tsx
import { redirect } from "next/navigation";
import { getCourses, elementHref } from "@/app/lib/data";

export default function Page() {
  const courses = getCourses();
  if (courses.length > 0) {
    const firstCourse = courses[0];
    redirect(elementHref({ kind: "teaching", slug: firstCourse.slug, title: firstCourse.title, year: firstCourse.year }));
  }
  return null;
}
