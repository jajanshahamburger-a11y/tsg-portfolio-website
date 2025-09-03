import { PropsWithChildren } from "react";

type QuoteProps = {
  cite?: string;
  className?: string;
};

export default function Quote({
  cite,
  className = "",
  children,
}: PropsWithChildren<QuoteProps>) {
  return (
    <blockquote className={`musing-quote project-quote ${className}`}>
      <p className="musing-quote-text project-quote-text">{children}</p>
      {cite && (
        <div className="musing-quote-cite project-quote-cite">{cite}</div>
      )}
    </blockquote>
  );
}
