import { PropsWithChildren } from "react";
import "@/app/styles/editorial.css";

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
    ? "content-cover"
    : align === "wide"
    ? "content-figure-centerpiece-wide"
    : align === "center"
    ? "content-figure-centerpiece"
    : "";
  return (
    <figure className={`${alignClass} ${className}`}>
      {children}
      {caption && (
        <figcaption className="content-media-caption">{caption}</figcaption>
      )}
    </figure>
  );
}
