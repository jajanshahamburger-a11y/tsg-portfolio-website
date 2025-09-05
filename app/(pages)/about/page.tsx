// app/(pages)/about/page.tsx
import SubpageSidebar from "@/app/components/navigation/SubpageSidebar";

export default function Page() {
  return (
    <div className="content-layout">
      <SubpageSidebar roomId={4} />
      <main className="content-main">{/* Subpage content goes here */}</main>
    </div>
  );
}
