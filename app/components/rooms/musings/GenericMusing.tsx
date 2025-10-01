// app/components/rooms/musings/GenericMusing.tsx
import type { Musing } from "@/app/lib/definitions";
import "./musing-styles.css";

type GenericMusingProps = {
  musing: Musing;
};

export default function GenericMusing({ musing }: GenericMusingProps) {
  const typeTitle = musing.type
    ? musing.type.charAt(0) + musing.type.slice(1).toLowerCase()
    : undefined;
  const meta = [typeTitle, musing.year].filter(Boolean).join(" ⋅ ");
  return (
    <article className="musing-container" data-kind="musing">
      <header className="musing-header">
        {meta && <p className="musing-meta">{meta}</p>}
        <h1 className="musing-title">{musing.title}</h1>
      </header>
    </article>
  );
}
