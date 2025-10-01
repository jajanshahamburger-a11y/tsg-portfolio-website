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
    <blockquote className={`content-quote ${className}`}>
      <p className="content-quote-text">{children}</p>
      {cite && <div className="content-quote-cite">{cite}</div>}
    </blockquote>
  );
}
