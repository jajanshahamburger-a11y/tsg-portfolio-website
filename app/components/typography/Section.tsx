import { PropsWithChildren, HTMLAttributes } from "react";
import type { JSX } from "react";

type SectionProps = HTMLAttributes<HTMLElement> & {
  as?: keyof JSX.IntrinsicElements;
  spacing?: string; // tailwind space-y-
};

export default function Section({
  as = "section",
  spacing = "space-y-4",
  className = "",
  children,
  ...rest
}: PropsWithChildren<SectionProps>) {
  const Tag = as as any;
  return (
    <Tag className={`${spacing} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
