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
    <div className={`content-callout ${className}`}>
      {label && <h2 className="content-callout-label">{label}</h2>}
      <div className="content-callout-text">{children}</div>
    </div>
  );
}
