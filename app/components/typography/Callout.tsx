import { PropsWithChildren } from "react";

type CalloutProps = {
  label?: string;
  className?: string;
};

export default function Callout({
  label,
  className = "",
  children,
}: PropsWithChildren<CalloutProps>) {
  return (
    <div className={`musing-callout project-callout ${className}`}>
      {label && (
        <h2 className="musing-callout-label project-heading">{label}</h2>
      )}
      <div className="musing-callout-text project-callout-text">{children}</div>
    </div>
  );
}
