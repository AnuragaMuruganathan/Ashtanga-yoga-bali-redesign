import { consultationsShort, programDetails, priceNote } from "@/content/highlights";
import { currentPrograms, getProgram } from "@/content/programs";
import { bookable, parseDay, today } from "@/content/season";
import { ApplyLink } from "../apply/apply-link";
import { SeasonCalendar } from "../season-calendar";
import { Bento, Chip, Tile, cx } from "../ui";

const columns: Record<number, string> = { 1: "lg:grid-cols-1", 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" };

export async function ProgramsSection() {
  const now = parseDay(await today());
  const ongoing = getProgram("practice-intensive");
  // Programs that can still be joined, soonest first, then the year-round practice.
  const programs = [...bookable(currentPrograms, now).filter((p) => programDetails[p.slug]), ongoing].slice(0, 4);

  return (
    <Bento id="programs" label="Programs" className="grid-cols-1 lg:grid-cols-12 lg:grid-rows-[1fr_auto]">
      <Tile className="flex flex-col gap-[5px] lg:col-span-6 xl:col-span-5">
        <h2 className="text-h2">Upcoming intensives &amp; programs</h2>
        <p>Students of all levels are taught together, at their own pace, with one-on-one guidance.</p>
        <div className="flex flex-col gap-[5px] border-t border-line pt-[5px]">
          <div className="flex flex-wrap items-baseline justify-between gap-x-[5px]">
            <h3 className="font-display text-[1.2rem] text-ink">Private consultations</h3>
            <p className="text-small text-muted">In person or online</p>
          </div>
          <ul className="flex flex-col gap-[5px]">
            {consultationsShort.map((o) => (
              <li key={o.title} className="text-small">
                <span className="font-semibold text-ink">{o.title}.</span> {o.text}
              </li>
            ))}
          </ul>
          <ApplyLink program="Private Consultation" variant="outline" className="self-start">
            Ask about a consultation
          </ApplyLink>
        </div>
      </Tile>

      <Tile className="flex flex-col gap-[5px] lg:col-span-6 xl:col-span-7">
        <SeasonCalendar programs={currentPrograms} ongoing={ongoing} />
        <p className="text-small text-muted">{priceNote}</p>
      </Tile>

      {/* Cards share row tracks, so titles, dates, lists and buttons line up. */}
      <div className={cx("grid gap-[var(--seam)] sm:grid-cols-2 lg:col-span-12 lg:grid-rows-[auto_auto_1fr_auto]", columns[programs.length])}>
        {programs.map((p, i) => {
          const details = programDetails[p.slug];
          const accent = i === 0;
          return (
            <Tile key={p.slug} tone={accent ? "indigo" : "white"} className="row-span-4 grid grid-rows-subgrid gap-[5px]">
              <h3 className="text-h3">{p.short ?? p.name}</h3>
              <p className={cx("flex flex-wrap items-center gap-[5px] font-display text-[1.15rem]", accent ? "text-white" : "text-indigo")}>
                {p.dates}
                {details.note && <Chip tone={accent ? "dark" : "light"}>{details.note}</Chip>}
              </p>
              <ul className={cx("tick-list", accent && "[&>li]:before:bg-white")}>
                {details.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <ApplyLink program={p.name} variant={accent ? "light" : "outline"} className="self-end justify-self-start">
                Apply
              </ApplyLink>
            </Tile>
          );
        })}
      </div>
    </Bento>
  );
}
