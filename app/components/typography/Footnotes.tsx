import { PropsWithChildren } from "react";

type FootnoteRefProps = {
  n: number;
  label?: string;
  id?: string;
  className?: string;
};

export function FootnoteRef({
  n,
  label = String(n),
  id,
  className = "",
}: FootnoteRefProps) {
  const refId = id ?? `fnref-${n}`;
  const noteId = `fn-${n}`;
  return (
    <sup
      id={refId}
      className={`align-super text-xs font-futura-triplex-regular ${className}`}
    >
      <a
        className="cursor-help"
        href={`#${noteId}`}
        style={{ textDecoration: "none" }}
      >
        {label}
      </a>
    </sup>
  );
}

type FootnotesProps = {
  className?: string;
};

export function Footnotes({
  children,
  className = "",
}: PropsWithChildren<FootnotesProps>) {
  return (
    <section
      className={`mt-12 pt-6 border-t border-dotted border-black/50 text-sm font-times-regular ${className}`}
      aria-label="Footnotes"
    >
      <ol className="space-y-2 pl-6 list-decimal">{children}</ol>
    </section>
  );
}

type FootnoteItemProps = {
  n: number;
  className?: string;
};

export function FootnoteItem({
  n,
  className = "",
  children,
}: PropsWithChildren<FootnoteItemProps>) {
  const noteId = `fn-${n}`;
  const refId = `fnref-${n}`;
  return (
    <li
      id={noteId}
      value={n}
      className={`leading-relaxed [&_a]:underline [&_a]:decoration-dotted [&_a]:underline-offset-2 ${className}`}
    >
      <div>
        {children}
        <a
          href={`#${refId}`}
          className="ml-2 text-xs text-black/60 hover:text-black underline decoration-dotted underline-offset-2"
          aria-label={`Back to reference ${n}`}
        >
          ↪
        </a>
      </div>
    </li>
  );
}
