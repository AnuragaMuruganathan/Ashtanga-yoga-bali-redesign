import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { isExternal } from "./rich-text";

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

export function SmartLink({ href, children, className, ...rest }: { href: string } & Omit<ComponentProps<"a">, "href">) {
  const plain = isExternal(href) || /^(mailto:|tel:|#)/.test(href) || href.endsWith(".pdf");
  if (plain) {
    const external = isExternal(href);
    return (
      <a href={href} className={className} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }
  return (
    <Link href={href} className={className} {...rest}>
      {children}
    </Link>
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 12" aria-hidden="true" className={cx("h-[0.7em] w-[1.4em] shrink-0", className)} fill="none">
      <path d="M0 6h22M17 1l5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/** Understated text link with a sliding arrow. */
export function ArrowLink({
  href,
  children,
  className,
  tone = "indigo",
}: {
  href: string;
  children: ReactNode;
  className?: string;
  tone?: "indigo" | "light";
}) {
  return (
    <SmartLink
      href={href}
      className={cx(
        "group inline-flex min-h-11 items-center gap-[5px] font-medium",
        tone === "indigo" ? "text-indigo hover:text-indigo-deep" : "text-white/90 hover:text-white",
        className,
      )}
    >
      <span className="border-b border-current/35 transition-colors duration-300 group-hover:border-current">{children}</span>
      <Arrow className="transition-transform duration-300 ease-[var(--ease-breath)] group-hover:translate-x-1" />
    </SmartLink>
  );
}

const buttonBase =
  "group inline-flex min-h-11 items-center justify-center gap-[5px] rounded-[var(--radius-control)] px-3.5 text-[1.02rem] font-medium transition-[background-color,color,border-color] duration-300";

export const buttonStyles = {
  solid: "bg-indigo text-white hover:bg-indigo-deep",
  light: "bg-white text-indigo hover:bg-indigo-soft",
  outline: "border border-indigo/40 text-indigo hover:border-indigo hover:bg-indigo hover:text-white",
};

export function Button({
  href,
  children,
  variant = "solid",
  className,
  ...rest
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof buttonStyles;
  className?: string;
} & Omit<ComponentProps<"a">, "href">) {
  return (
    <SmartLink href={href} className={cx(buttonBase, buttonStyles[variant], className)} {...rest}>
      {children}
      <Arrow className="transition-transform duration-300 ease-[var(--ease-breath)] group-hover:translate-x-1" />
    </SmartLink>
  );
}
export { buttonBase };

type TileTone = "white" | "indigo" | "ink" | "mist";
const tileTones: Record<TileTone, string> = {
  white: "bg-tile",
  indigo: "bg-indigo text-white/90 [&_h2]:text-white [&_h3]:text-white [&_h4]:text-white",
  ink: "bg-ink text-white/80 [&_h2]:text-white [&_h3]:text-white [&_h4]:text-white",
  mist: "bg-indigo-soft",
};

/** A bento tile. Layout (spans) comes from className; content always starts at the top. */
export function Tile({
  tone = "white",
  flush = false,
  className,
  children,
  ...rest
}: { tone?: TileTone; flush?: boolean } & ComponentProps<"div">) {
  return (
    <div data-reveal className={cx("tile", flush && "tile-flush", tileTones[tone], className)} {...rest}>
      {children}
    </div>
  );
}

/** A band of tiles with its own anchor; its height comes from its content. */
export function Bento({
  id,
  label,
  className,
  children,
}: {
  id: string;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-label={label} className="bento-section">
      <div className={cx("bento", className)}>{children}</div>
    </section>
  );
}

/** A large fact: a figure or short phrase directly above its supporting line. */
export function Fact({ big, children, className }: { big: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={cx("@container flex flex-col gap-[5px]", className)}>
      <p className="font-display text-[clamp(1.75rem,15cqi,2.75rem)] leading-none tracking-[-0.02em] text-ink">{big}</p>
      <p className="text-small">{children}</p>
    </div>
  );
}

/** The one chip style, for light or dark backgrounds. Wrap in <li> inside lists. */
export function Chip({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <span
      className={cx(
        "inline-block rounded-[var(--radius-control)] px-[5px] py-px font-sans text-caption",
        tone === "light" ? "bg-indigo-soft text-indigo-deep" : "bg-white/15 text-white",
      )}
    >
      {children}
    </span>
  );
}

/** A wrapping list of chips. */
export function ChipList({ items, tone = "light", className }: { items: readonly string[]; tone?: "light" | "dark"; className?: string }) {
  return (
    <ul className={cx("flex flex-wrap gap-[5px]", className)}>
      {items.map((item) => (
        <li key={item}>
          <Chip tone={tone}>{item}</Chip>
        </li>
      ))}
    </ul>
  );
}

/** The one quote style used across the site. */
export function Quote({
  text,
  name,
  source,
  tone = "light",
  size = "quote",
  className,
}: {
  text: string;
  name?: string;
  source?: string;
  tone?: "light" | "dark";
  size?: "quote" | "small";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <figure className={cx("flex flex-col gap-[5px]", className)}>
      <blockquote className={cx("font-display", size === "quote" ? "text-quote" : "text-[1.05rem] leading-snug", dark ? "text-white" : "text-ink")}>
        “{text}”
      </blockquote>
      {(name || source) && (
        <figcaption className={cx("text-small", dark ? "text-white/80" : "text-muted")}>
          {name && <span className={cx("font-semibold", dark ? "text-white" : "text-ink")}>{name}</span>}
          {name && source && " · "}
          {source}
        </figcaption>
      )}
    </figure>
  );
}
