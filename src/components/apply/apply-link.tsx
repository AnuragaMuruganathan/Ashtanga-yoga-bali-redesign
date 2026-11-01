"use client";

import type { ReactNode } from "react";
import { Arrow, buttonBase, buttonStyles, cx } from "../ui";
import { APPLY_EVENT } from "./events";

/**
 * Jumps to the application form with this program already filled in.
 * `variant="plain"` drops the button styling, for whole rows that act as links.
 */
export function ApplyLink({
  program,
  children = "Apply",
  variant = "solid",
  className,
}: {
  program: string;
  children?: ReactNode;
  variant?: keyof typeof buttonStyles | "plain";
  className?: string;
}) {
  return (
    <a
      href="#apply"
      onClick={() => window.dispatchEvent(new CustomEvent(APPLY_EVENT, { detail: program }))}
      className={variant === "plain" ? className : cx(buttonBase, buttonStyles[variant], className)}
    >
      {children}
      {variant !== "plain" && <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />}
    </a>
  );
}
