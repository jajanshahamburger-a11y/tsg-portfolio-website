"use client";

import { useEffect, useState } from "react";
import "@/app/styles/editorial.css";

type PdfViewerProps = {
  src: string; // public path like "/musings/landscrapes/Landscrape.pdf"
  title?: string;
  className?: string;
  height?: number | string; // e.g., 800 or "80vh"
  downloadLabel?: string;
};

export default function PdfViewer({
  src,
  title = "Document",
  className = "",
  height = "80vh",
  downloadLabel = "Download PDF",
}: PdfViewerProps) {
  const [canEmbed, setCanEmbed] = useState(true);

  useEffect(() => {
    setCanEmbed(true);
  }, [src]);

  return (
    <div className={`content-pdf-container ${className}`}>
      {canEmbed ? (
        <embed
          src={src}
          type="application/pdf"
          title={title}
          className="w-full border border-black/20 rounded "
          style={{
            height: typeof height === "number" ? `${height}px` : height,
          }}
          onError={() => setCanEmbed(false)}
        />
      ) : (
        <div className="p-4 border border-dashed border-black/30 rounded">
          <p className="mb-2 font-times-regular">
            Your browser cannot display PDFs inline— Please download the PDF to
            view it.
          </p>
          <a
            href={src}
            download
            className="underline decoration-dotted underline-offset-2 font-futura-triplex-regular"
          >
            {downloadLabel}
          </a>
        </div>
      )}
      {/* Always show a plain link below as an alternative action */}
      <div className="mt-3">
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm ml-4 uppercase text-black/60 hover:text-black underline decoration-dotted underline-offset-2"
        >
          ↪ View PDF in a New Tab
        </a>
      </div>
    </div>
  );
}
