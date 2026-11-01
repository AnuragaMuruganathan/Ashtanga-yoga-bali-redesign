import { cacheLife } from "next/cache";
import type { Program } from "./programs";

export const DAY = 86_400_000;
export const parseDay = (iso: string) => Date.parse(`${iso}T00:00:00Z`);

/** Today's date (UTC, YYYY-MM-DD), refreshed daily. */
export async function today() {
  "use cache";
  cacheLife("days");
  return new Date().toISOString().slice(0, 10);
}

/** A dated program can still be joined while at least a week of it remains. */
const JOINABLE_FOR = 7 * DAY;

/** Dated programs that can still be joined, soonest first. */
export function bookable(programs: Program[], now: number) {
  return programs
    .filter((p) => p.start && p.end && parseDay(p.end) + DAY - now >= JOINABLE_FOR)
    .sort((a, b) => parseDay(a.start!) - parseDay(b.start!));
}
