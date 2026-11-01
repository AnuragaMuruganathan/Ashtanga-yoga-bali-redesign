import { cacheLife } from "next/cache";
import Image from "next/image";
import emblemLight from "@/assets/img/emblemLight.webp";
import { sections, site } from "@/content/site";

const socials = [
  { label: "Facebook", href: site.social.facebook, path: "M14 8.5V6.8c0-.8.5-1 1-1h2V2.5h-2.8C11.1 2.5 10.5 4.7 10.5 6.2v2.3H8.5V12h2v9.5H14V12h2.6l.4-3.5H14z" },
  { label: "Instagram", href: site.social.instagram, path: "M12 7.4a4.6 4.6 0 100 9.2 4.6 4.6 0 000-9.2zm0 7.6a3 3 0 110-6 3 3 0 010 6zm4.8-8.9a1.1 1.1 0 100 2.2 1.1 1.1 0 000-2.2zM21 7.2c-.1-1.5-.4-2.8-1.5-3.8-1-1-2.4-1.4-3.8-1.5H8.3c-1.5.1-2.8.4-3.8 1.5-1 1-1.4 2.3-1.5 3.8v9.6c.1 1.5.4 2.8 1.5 3.8 1 1 2.3 1.4 3.8 1.5h7.4c1.5-.1 2.8-.4 3.8-1.5 1-1 1.4-2.3 1.5-3.8V7.2zm-2 10.6a3 3 0 01-1.7 1.7c-1.2.5-4 .4-5.3.4s-4.1.1-5.3-.4a3 3 0 01-1.7-1.7c-.5-1.2-.4-4-.4-5.3s-.1-4.1.4-5.3a3 3 0 011.7-1.7c1.2-.5 4-.4 5.3-.4s4.1-.1 5.3.4a3 3 0 011.7 1.7c.5 1.2.4 4 .4 5.3s.1 4.1-.4 5.3z" },
  { label: "YouTube", href: site.social.youtube, path: "M21.6 7.2a2.5 2.5 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 002.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 001.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 001.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z" },
];

export async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export function SocialLinks() {
  return (
    <ul className="flex gap-[5px]" aria-label="Social media">
      {socials.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:border-white/60 hover:text-white"
          >
            <span className="sr-only">{s.label} (opens in a new tab)</span>
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
              <path d={s.path} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

/**
 * Charcoal footer, as on the original site: one compact band. On the
 * landscape desktop home page it gives way to the footer tile in the last section.
 */
export function SiteFooter() {
  return (
    <footer className="site-footer p-[var(--seam)]">
      <div className="mx-auto grid max-w-[112rem] gap-[5px] rounded-[var(--radius-tile)] bg-ink p-[var(--pad)] text-white/75 lg:grid-cols-12 lg:items-center">
        <div className="flex items-center gap-[5px] lg:col-span-4">
          <a href="#top" aria-label={`${site.name}, back to top`} className="shrink-0">
            <Image src={emblemLight} alt="" sizes="48px" className="h-12 w-auto" />
          </a>
          <p className="flex flex-col font-display leading-tight">
            <span className="text-[1.1rem] text-white">{site.name}</span>
            <span className="italic text-white/80">{site.tagline}</span>
          </p>
        </div>
        <nav aria-label="Footer" className="lg:col-span-5">
          <ul className="flex flex-wrap gap-x-[5px]">
            {[...sections, { id: "apply", label: "Apply" }].map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="inline-flex min-h-11 items-center px-[5px] text-white/80 transition-colors hover:text-white">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-wrap items-center gap-[5px] lg:col-span-3 lg:justify-end">
          <a href={`mailto:${site.email}`} className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
            {site.email}
          </a>
          <SocialLinks />
        </div>
        <p className="border-t border-white/15 pt-[5px] text-small text-white/65 lg:col-span-12">
          © <CopyrightYear /> {site.name} · {site.location}
        </p>
      </div>
    </footer>
  );
}
