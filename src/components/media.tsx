"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { cx } from "./ui";

/**
 * Click-to-load YouTube: shows an original photograph (or YouTube's poster)
 * and only loads the player, and its third-party scripts, when asked.
 * `fill` makes it cover its positioned parent instead of keeping a 16:9 box.
 */
export function LiteYouTube({
  id,
  title,
  poster,
  posterAlt = "",
  fill = false,
  className,
}: {
  id: string;
  title: string;
  poster?: StaticImageData;
  posterAlt?: string;
  fill?: boolean;
  className?: string;
}) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className={cx("overflow-hidden bg-ink", fill ? "absolute inset-0" : "relative aspect-video", className)}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 flex size-full flex-col text-left">
          <span className="relative block w-full flex-1">
            {poster ? (
              <Image src={poster} alt={posterAlt} fill placeholder="blur" sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
            )}
          </span>
          {/* Title on a solid bar below the picture, so it never covers faces. */}
          <span className="flex w-full items-center gap-[5px] bg-ink p-[5px]">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-transform duration-300 group-hover:scale-105">
              <svg viewBox="0 0 24 24" className="ml-0.5 size-5" fill="currentColor" aria-hidden="true">
                <path d="M8 5.5v13l10.5-6.5L8 5.5z" />
              </svg>
            </span>
            <span className="min-w-0 font-display text-[1.05rem] leading-snug text-white">
              <span className="sr-only">Play video: </span>
              {title}
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
