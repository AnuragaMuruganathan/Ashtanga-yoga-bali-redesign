"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { LineageMoment } from "@/content/lineage";
import { Arrow, cx } from "./ui";

/**
 * A horizontal, dated filmstrip of the teachers' lineage. Native scrolling with
 * snap points (no scroll-jacking); arrow buttons and keyboard move one moment
 * at a time. A scroll-driven progress hairline shows position where supported.
 */
export function LineageStrip({
  moments,
  heading,
  label = "Lineage, 1975 to today",
}: {
  moments: LineageMoment[];
  heading: ReactNode;
  label?: string;
}) {
  const track = useRef<HTMLOListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("li");
    const distance = card ? card.getBoundingClientRect().width + 5 : el.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * distance, behavior: reduce ? "auto" : "smooth" });
  };

  const control =
    "inline-flex size-11 items-center justify-center rounded-[var(--radius-control)] border border-indigo/30 text-indigo transition-colors hover:border-indigo hover:bg-indigo hover:text-white disabled:pointer-events-none disabled:opacity-50";

  // Landscape desktop: the strip fills its tile and every photo shares one height set by the screen.
  return (
    <div className="lineage flex flex-col gap-[5px] p-[var(--pad)] fit:h-full">
      <div className="flex flex-wrap items-end justify-between gap-[5px]">
        {heading}
        <div className="flex gap-[5px]">
          <button type="button" onClick={() => step(-1)} disabled={edges.start} className={control}>
            <span className="sr-only">Earlier</span>
            <Arrow className="rotate-180" />
          </button>
          <button type="button" onClick={() => step(1)} disabled={edges.end} className={control}>
            <span className="sr-only">Later</span>
            <Arrow />
          </button>
        </div>
      </div>

      <ol
        ref={track}
        tabIndex={0}
        aria-label={label}
        className={cx(
          "lineage-track -mx-[var(--pad)] flex snap-x snap-mandatory items-start gap-[5px] fit:flex-1 fit:items-stretch overflow-x-auto overscroll-x-contain px-[var(--pad)] pb-[5px] pt-[5px] outline-offset-[-4px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          // Fade the cut-off card instead of slicing it mid-word.
          !edges.end && "[mask-image:linear-gradient(to_right,#000_calc(100%-3rem),transparent)]",
        )}
      >
        {moments.map((m) => {
          const portrait = m.photo && m.photo.image.height > m.photo.image.width;
          return (
            <li key={m.year} className="relative flex w-[min(74vw,15rem)] shrink-0 snap-start flex-col gap-[5px] border-t-2 border-indigo pt-[5px]">
              <span aria-hidden="true" className="absolute -top-[6px] left-0 size-2.5 rounded-full bg-om" />
              <h4 className="font-display text-[clamp(1.8rem,1.6rem+0.8vw,2.4rem)] leading-none tracking-[-0.02em] text-ink">{m.year}</h4>
              {m.photo ? (
                <figure className="flex flex-col gap-[5px]">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-control)] bg-indigo-soft fit:aspect-auto fit:h-[clamp(9rem,var(--screen)-23rem,30rem)]">
                    <Image
                      src={m.photo.image}
                      alt={m.photo.alt}
                      fill
                      sizes="(min-width: 768px) 15rem, 74vw"
                      className={portrait ? "object-contain" : "object-cover"}
                    />
                  </div>
                  {/* Same caption slot on every card, so the text below lines up. */}
                  <figcaption className="line-clamp-2 h-[2lh] text-caption text-muted">{m.photo.caption}</figcaption>
                </figure>
              ) : (
                <div aria-hidden="true" className="aspect-[4/3] rounded-[var(--radius-control)] bg-indigo-soft fit:aspect-auto fit:h-[clamp(9rem,var(--screen)-23rem,30rem)]" />
              )}
              <p className="text-small">{m.text}</p>
              {m.href && (
                <a href={m.href} className="group inline-flex min-h-11 items-center gap-[5px] text-small font-medium text-indigo">
                  <span className="border-b border-current/30 group-hover:border-current">Read more</span>
                  <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              )}
            </li>
          );
        })}
      </ol>
      <div aria-hidden="true" className="h-0.5 w-full rounded-full bg-indigo-soft">
        <div className="lineage-progress h-0.5 origin-left rounded-full bg-indigo" />
      </div>
    </div>
  );
}
