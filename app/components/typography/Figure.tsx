import { PropsWithChildren } from "react";

type FigureProps = {
  caption?: string;
  align?: "center" | "wide" | "left" | "right";
  cover?: boolean;
  className?: string;
};

export default function Figure({
  caption,
  align = "center",
  cover = false,
  className = "",
  children,
}: PropsWithChildren<FigureProps>) {
  const alignClass = cover
    ? "musing-cover project-cover about-cover"
    : align === "wide"
    ? "musing-figure-centerpiece-wide project-figure-centerpiece"
    : align === "center"
    ? "musing-figure-centerpiece project-figure-centerpiece"
    : "";
  return (
    <figure className={`${alignClass} ${className}`}>
      {children}
      {caption && (
        <figcaption className="musing-caption project-caption">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
