"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import emblem from "@/assets/img/emblem.webp";
import { sections, site } from "@/content/site";
import { Arrow, buttonBase, buttonStyles, cx } from "./ui";

const ids = [...sections.map((s) => s.id), "apply"];

/** The logo's name, set as live text so it stays legible at header size. */
function Wordmark() {
  return (
    <span aria-hidden="true" className="flex flex-col font-display leading-none text-ink">
      <span className="text-[1.05rem] lg:text-[1.15rem]">Ashtanga Yoga Bali</span>
      <span className="text-caption text-muted">Research Center</span>
    </span>
  );
}

/** Tracks which section sits under the reading line just below the header. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const visible = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting);
        setActive(ids.find((id) => visible.get(id)) ?? null);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
  return active;
}

export function SiteHeader() {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cx(
        "sticky top-0 z-50 border-b bg-white transition-[border-color,box-shadow] duration-300",
        scrolled ? "border-line shadow-[0_6px_20px_-16px_rgba(34,41,47,0.5)]" : "border-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-[var(--header-h)] max-w-[112rem] items-center justify-between gap-[5px] px-[calc(var(--seam)+var(--pad))]">
        <a href="#top" className="flex shrink-0 items-center gap-[5px] py-1" aria-label={`${site.name}, back to top`}>
          <Image src={emblem} alt="" preload sizes="48px" className="h-11 w-auto lg:h-12" />
          <Wordmark />
        </a>

        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="flex items-center">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={active === s.id ? "true" : undefined}
                  className="relative inline-flex min-h-11 items-center px-2 text-[1.05rem] font-medium text-ink transition-colors hover:text-indigo aria-[current=true]:text-indigo xl:px-2.5"
                >
                  {s.label}
                  <span
                    aria-hidden="true"
                    className={cx(
                      "absolute inset-x-2 bottom-1.5 h-0.5 origin-left rounded-full bg-om transition-transform duration-300 xl:inset-x-2.5",
                      active === s.id ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </a>
              </li>
            ))}
            <li className="ml-[5px]">
              <a
                href="#apply"
                aria-current={active === "apply" ? "true" : undefined}
                className={cx(buttonBase, buttonStyles.solid, "min-h-10")}
              >
                Apply
              </a>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="-mr-2 inline-flex size-11 items-center justify-center rounded text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(true)}
        >
          <span className="sr-only">Open menu</span>
          <svg viewBox="0 0 24 24" className="size-6" fill="none" aria-hidden="true">
            <path d="M3 8h18M7 15h14" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </div>

      <MobileMenu open={open} onClose={() => setOpen(false)} active={active} />
    </header>
  );
}

function MobileMenu({ open, onClose, active }: { open: boolean; onClose: () => void; active: string | null }) {
  const panel = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const onKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panel.current) return;
      const focusable = panel.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    },
    [onClose],
  );

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    panel.current?.querySelector<HTMLElement>("button")?.focus();
    return () => {
      html.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onKey]);

  // Close first, then scroll, so the scroll lock never swallows the jump.
  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    onClose();
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
        history.replaceState(null, "", `#${id}`);
      }),
    );
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panel}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain bg-white lg:hidden"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-line px-[calc(var(--seam)+var(--pad))]">
            <span className="flex items-center gap-[5px]">
              <Image src={emblem} alt="" sizes="48px" className="h-11 w-auto" />
              <Wordmark />
            </span>
            <button type="button" onClick={onClose} className="-mr-2 inline-flex size-11 items-center justify-center rounded text-ink">
              <span className="sr-only">Close menu</span>
              <svg viewBox="0 0 24 24" className="size-6" fill="none" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>
          <nav aria-label="Sections" className="flex-1 px-[calc(var(--seam)+var(--pad))] pb-[max(var(--pad),env(safe-area-inset-bottom))] pt-[5px]">
            <ul className="divide-y divide-line">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={(e) => go(e, s.id)}
                    aria-current={active === s.id ? "true" : undefined}
                    className="flex min-h-14 items-center justify-between font-display text-[1.6rem] text-ink aria-[current=true]:text-indigo"
                  >
                    {s.label}
                    <Arrow className="text-indigo" />
                  </a>
                </li>
              ))}
            </ul>
            <a href="#apply" onClick={(e) => go(e, "apply")} className={cx(buttonBase, buttonStyles.solid, "mt-[5px] w-full min-h-12")}>
              Apply to practice
            </a>
            <p className="mt-[5px] flex min-h-11 items-center justify-center">
              <a href={`mailto:${site.email}`} className="link-inline">
                {site.email}
              </a>
            </p>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
