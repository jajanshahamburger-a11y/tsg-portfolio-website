import { PropsWithChildren } from "react";

type MediaGridProps = {
  tall?: boolean;
  className?: string;
};

export default function MediaGrid({
  tall = false,
  className = "",
  children,
}: PropsWithChildren<MediaGridProps>) {
  const base = tall
    ? "project-media musing-media"
    : "project-media musing-media";
  return <div className={`${base} ${className}`}>{children}</div>;
}
