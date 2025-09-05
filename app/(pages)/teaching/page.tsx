// app/(pages)/teaching/page.tsx
import SubpageSidebar from "@/app/components/navigation/SubpageSidebar";

export default function Page() {
  return (
    <div className="content-layout">
      <SubpageSidebar roomId={5} />
      <main className="content-main">{/* Subpage content goes here */}</main>
    </div>
  );
}
