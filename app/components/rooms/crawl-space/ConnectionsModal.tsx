"use client";

import { useEffect, useState } from "react";
import Modal from "@/app/components/ui/Modal";
import CrawlBlockRenderer from "@/app/components/rooms/crawl-space/CrawlBlockRenderer";
import type { CrawlNode } from "@/app/lib/definitions";

type ConnectionsModalProps = {
  open: boolean;
  node: CrawlNode | null;
  neighbors: string[];
  getTitle: (id: string) => string;
  onFocusNode: (id: string) => void;
  onClose: () => void;
};

export default function ConnectionsModal({
  open,
  node,
  neighbors,
  getTitle,
  onFocusNode,
  onClose,
}: ConnectionsModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!open || !mounted) return null;

  const title = node ? getTitle(node.id) : "Connections";

  const PanelContent = (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-lg font-futura-triplex-regular leading-tight">
          {title}
        </h2>
        <button
          aria-label="Close"
          className="text-white/70 hover:text-white text-sm"
          onClick={onClose}
        >
          ✕
        </button>
      </div>

      {node?.blocks?.length ? (
        <div className="space-y-3">
          <CrawlBlockRenderer blocks={node.blocks} />
        </div>
      ) : (
        <div className="text-white/60 text-sm">No content for this node.</div>
      )}

      <hr className="border-white/20" />

      <div>
        <div className="text-sm uppercase tracking-wide text-white/70 mb-2">
          Connections
        </div>
        <ul className="space-y-1">
          {neighbors.map((id) => (
            <li key={id}>
              <button
                className="underline decoration-dotted underline-offset-2"
                onClick={() => onFocusNode(id)}
              >
                {getTitle(id)}
              </button>
            </li>
          ))}
          {!neighbors.length && <li className="text-white/50">None</li>}
        </ul>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop anchored panel */}
      <div
        className="hidden md:block absolute z-20"
        style={{
          top: `${window.innerHeight / 4.5}px`,
          left: 32,
          width: 360,
        }}
      >
        <div className="bg-black border border-white/20 p-4 h-[70vh] overflow-auto">
          {PanelContent}
        </div>
      </div>

      {/* Mobile centered modal */}
      <div className="md:hidden">
        <Modal
          open={open}
          onClose={onClose}
          ariaLabel={title}
          overlayClassName="bg-black/40"
        >
          <div className="w-[320px] h-[70vh] overflow-auto">{PanelContent}</div>
        </Modal>
      </div>
    </>
  );
}
