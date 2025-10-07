"use client";

import dynamic from "next/dynamic";
import SmartImage from "@/app/components/ui/SmartImage";
import type { CrawlBlock } from "@/app/lib/definitions";

// Lazy-load PdfViewer only when needed
const PdfViewer = dynamic(() => import("@/app/components/ui/PdfViewer"), {
  ssr: false,
});

// Component escape hatch registry: dynamic import by name
const ComponentRegistry: Record<
  string,
  () => Promise<{ default: React.ComponentType<any> }>
> = {
  Starburst: () => import("./components/Starburst"),
};

export default function CrawlBlockRenderer({
  blocks,
}: {
  blocks: CrawlBlock[];
}) {
  return (
    <div className="space-y-6">
      {blocks.map((block, idx) => {
        switch (block.kind) {
          case "text":
            return (
              <p
                key={idx}
                className="font-times-regular text-white/90 leading-relaxed"
              >
                {block.prose}
              </p>
            );
          case "image":
            return (
              <figure key={idx}>
                <SmartImage
                  src={block.src}
                  alt={block.alt ?? ""}
                  width={1200}
                  height={800}
                  className="h-auto w-full object-contain"
                />
                {block.caption && (
                  <figcaption className="mt-2 text-white/70 text-sm font-times-italic">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );
          case "video":
            return (
              <video
                key={idx}
                className="w-full max-h-[70vh]"
                src={block.src}
                poster={block.poster}
                controls
                preload="metadata"
              />
            );
          case "audio":
            return (
              <audio
                key={idx}
                className="w-full"
                src={block.src}
                controls
                preload="metadata"
              />
            );
          case "pdf":
            return (
              <PdfViewer
                key={idx}
                src={block.src}
                className="bg-white"
                height={600}
              />
            );
          case "link":
            return (
              <a
                key={idx}
                href={block.href}
                className="underline decoration-dotted underline-offset-2 font-futura-triplex-regular"
              >
                {block.label ?? block.href}
              </a>
            );
          case "iframe":
            return (
              <div key={idx} className="w-full aspect-video">
                <iframe
                  title={block.title ?? "Embedded content"}
                  src={block.src}
                  className="w-full h-full border border-white/20"
                  allow="fullscreen"
                />
              </div>
            );
          case "component": {
            const loader = ComponentRegistry[block.name];
            if (!loader) return null;
            const DynamicComp = dynamic(loader, { ssr: false });
            return <DynamicComp key={idx} />;
          }
          default:
            return null;
        }
      })}
    </div>
  );
}
