import Link from "next/link";
import { Fragment, type ReactNode } from "react";

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export const isExternal = (href: string) => /^(https?:)?\/\//.test(href);

/** Renders inline `[label](href)` links inside original copy. */
export function Inline({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    const [whole, label, href] = match;
    const index = match.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    parts.push(
      isExternal(href) ? (
        <a key={index} href={href} target="_blank" rel="noopener noreferrer" className="link-inline">
          {label}
        </a>
      ) : href.startsWith("mailto:") || href.startsWith("tel:") ? (
        <a key={index} href={href} className="link-inline">
          {label}
        </a>
      ) : (
        <Link key={index} href={href} className="link-inline">
          {label}
        </Link>
      ),
    );
    last = index + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts.map((p, i) => (typeof p === "string" ? <Fragment key={`t${i}`}>{p}</Fragment> : p))}</>;
}

export function Paragraphs({ items, className }: { items: string[]; className?: string }) {
  return (
    <>
      {items.map((text) => (
        <p key={text.slice(0, 48)} className={className}>
          <Inline text={text} />
        </p>
      ))}
    </>
  );
}
