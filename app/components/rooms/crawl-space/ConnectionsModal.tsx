"use client";

import Modal from "@/app/components/ui/Modal";

type ConnectionsModalProps = {
  open: boolean;
  title: string;
  nodeId: string;
  edges: Array<{ from: string; to: string }>;
  findTitle: (id: string) => string;
  onSelect: (id: string) => void;
  onClose: () => void;
};

export default function ConnectionsModal({
  open,
  title,
  nodeId,
  edges,
  findTitle,
  onSelect,
  onClose,
}: ConnectionsModalProps) {
  const neighborIds = Array.from(
    new Set(
      edges.flatMap((e) =>
        e.from === nodeId ? [e.to] : e.to === nodeId ? [e.from] : []
      )
    )
  );
  return (
    <Modal open={open} onClose={onClose} ariaLabel={title}>
      <div className="space-y-6">
        <div className="pt-2">
          <h2 className="text-xl font-futura-triplex-regular mb-2">
            Connections
          </h2>
          <ul className="space-y-1">
            {neighborIds.map((id) => (
              <li key={id}>
                <button
                  className="underline decoration-dotted underline-offset-2"
                  onClick={() => onSelect(id)}
                >
                  {findTitle(id)}
                </button>
              </li>
            ))}
            {!neighborIds.length && <li className="text-white/50">None</li>}
          </ul>
        </div>
      </div>
    </Modal>
  );
}
