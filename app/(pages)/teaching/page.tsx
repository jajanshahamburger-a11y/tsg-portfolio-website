// app/(pages)/teaching/page.tsx
import SubpageSidebar from "@/app/components/navigation/SubpageSidebar";

export default function Page() {
  return (
    <div className="flex min-h-screen bg-white">
      <SubpageSidebar roomId={5} />
      <main className="w-2/3 min-h-screen bg-white text-black p-10">
        {/* Subpage content goes here */}
      </main>
    </div>
  );
}
