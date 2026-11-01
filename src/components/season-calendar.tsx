import type { Program } from "@/content/programs";
import { DAY, bookable, parseDay, today } from "@/content/season";
import { ApplyLink } from "./apply/apply-link";
import { cx } from "./ui";

const monthStart = (t: number) => {
  const d = new Date(t);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1);
};
const nextMonth = (t: number) => {
  const d = new Date(t);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1);
};
const monthLabel = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });
const yearLabel = new Intl.DateTimeFormat("en", { year: "numeric", timeZone: "UTC" });

/** Month gridlines and the "today" mark behind a program bar. */
function Axis({ gridlines, today, children }: { gridlines: string[]; today: string; children: React.ReactNode }) {
  return (
    <div className="relative h-full">
      {gridlines.map((left) => (
        <span key={left} aria-hidden="true" className="absolute inset-y-0 border-l border-ink/10" style={{ left }} />
      ))}
      <span aria-hidden="true" className="absolute inset-y-0 w-px bg-om/70" style={{ left: today }} />
      {children}
    </div>
  );
}

const row = "grid gap-[5px] py-[5px] md:grid-cols-[13rem_1fr] md:items-center";
// Desktop: rows share the height the tile is given, each centred in its band.
const rowLink = cx(row, "rounded-[var(--radius-control)] transition-colors hover:bg-indigo-soft/60 lg:flex-1 lg:content-center");

/**
 * The season at the shala: programs that can still be joined, drawn on a real
 * month axis with a "today" mark, plus the year-round daily practice. Each row
 * links to the application form with that program filled in.
 */
export async function SeasonCalendar({ programs, ongoing }: { programs: Program[]; ongoing: Program }) {
  const now = parseDay(await today());
  const dated = bookable(programs, now);

  const from = monthStart(Math.min(now, ...dated.map((p) => parseDay(p.start!))));
  const to = nextMonth(Math.max(now + 60 * DAY, ...dated.map((p) => parseDay(p.end!))));
  const span = to - from;
  const pct = (t: number) => `${(((t - from) / span) * 100).toFixed(3)}%`;

  const months: { label: string; left: string; width: string }[] = [];
  for (let m = from; m < to; m = nextMonth(m)) {
    const month = monthLabel.format(m);
    const withYear = m === from || month === "Jan";
    months.push({
      label: withYear ? `${month} ${yearLabel.format(m)}` : month,
      left: pct(m),
      width: `${(((nextMonth(m) - m) / span) * 100).toFixed(3)}%`,
    });
  }

  const gridlines = months.map((m) => m.left);
  const todayAt = pct(now);

  return (
    <div className="season lg:flex lg:flex-1 lg:flex-col">
      {/* Month header: "Today" on its own line so it never covers a month. */}
      <div aria-hidden="true" className="grid md:grid-cols-[13rem_1fr] md:gap-[5px]">
        <div className="hidden md:block" />
        <div className="relative h-11">
          <span
            className="absolute top-0 -translate-x-1/2 rounded-full bg-om px-[5px] text-caption font-medium text-white"
            style={{ left: todayAt }}
          >
            Today
          </span>
          {months.map((m) => (
            <span key={m.left} className="absolute bottom-[5px] pl-[5px] text-caption text-muted" style={{ left: m.left, width: m.width }}>
              {m.label}
            </span>
          ))}
        </div>
      </div>

      <ul className="border-t border-line lg:flex lg:flex-1 lg:flex-col">
        {dated.map((p) => {
          const start = parseDay(p.start!);
          const end = parseDay(p.end!) + DAY;
          const pastWidth = Math.max(0, Math.min(now, end) - start);
          return (
            <li key={p.slug} className="border-b border-line lg:flex lg:flex-1 lg:flex-col">
              <ApplyLink program={p.name} variant="plain" className={rowLink}>
                <span>
                  <span className="block font-display text-[1.1rem] leading-tight text-ink">{p.short ?? p.name}</span>
                  <span className="block text-small text-indigo">{p.dates}</span>
                </span>
                <span className="block h-6 md:h-8">
                  <Axis gridlines={gridlines} today={todayAt}>
                    <span
                      aria-hidden="true"
                      className="season-bar absolute top-1/2 h-2.5 min-w-2.5 -translate-y-1/2 overflow-hidden rounded-full bg-indigo"
                      style={{ left: pct(start), width: `max(0.75rem, ${(((end - start) / span) * 100).toFixed(3)}%)` }}
                    >
                      {pastWidth > 0 && (
                        <span className="absolute inset-y-0 left-0 bg-white/45" style={{ width: `${((pastWidth / (end - start)) * 100).toFixed(2)}%` }} />
                      )}
                    </span>
                  </Axis>
                </span>
              </ApplyLink>
            </li>
          );
        })}
        <li className="border-b border-line lg:flex lg:flex-1 lg:flex-col">
          <ApplyLink program={ongoing.name} variant="plain" className={rowLink}>
            <span>
              <span className="block font-display text-[1.1rem] leading-tight text-ink">{ongoing.name}</span>
              <span className="block text-small text-indigo">Daily Mysore, year round</span>
            </span>
            <span className="block h-6 md:h-8">
              <Axis gridlines={gridlines} today={todayAt}>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2 rounded-full bg-[repeating-linear-gradient(90deg,var(--color-moss)_0_6px,transparent_6px_10px)] opacity-80"
                />
              </Axis>
            </span>
          </ApplyLink>
        </li>
      </ul>
    </div>
  );
}
