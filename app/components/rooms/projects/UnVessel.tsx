// app/components/rooms/projects/UnVessel.tsx
export default function UnVessel() {
  return (
    <article className="prose prose-invert max-w-none">
      <h1 className="font-futura-light uppercase tracking-wide text-4xl mb-4">
        UnVessel
      </h1>
      <p className="font-times-regular text-lg">
        An installation exploring containers, bodies, and the act of
        holding/emptying across landscapes. Media: mixed media installation,
        sound, video.
      </p>
      {/* Replace below with real media once available */}
      <div className="mt-8 grid grid-cols-1 gap-4">
        <div className="aspect-video bg-white/5 border border-white/10 rounded" />
        <div className="h-64 bg-white/5 border border-white/10 rounded" />
      </div>
    </article>
  );
}
