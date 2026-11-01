// One-page audit: for each section and viewport, jumps to the section anchor,
// screenshots the screen, and checks fit and integrity:
//  - clipped tiles (content taller than its tile, hidden by overflow)
//  - section taller than one screen (desktop only)
//  - horizontal overflow, and the header covering the section top
// Usage: node scripts/sections.mjs [baseUrl] [outDir] [--sizes=1440x900,1280x720,390x844]
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const args = process.argv.slice(2);
const flag = (n, d) => args.find((a) => a.startsWith(`--${n}=`))?.split("=")[1] ?? d;
const [base = "http://localhost:4791", outDir = "sections-out"] = args.filter((a) => !a.startsWith("--"));
const sizes = flag("sizes", "1440x900,1280x720,390x844").split(",").map((s) => s.split("x").map(Number));
const shots = flag("shots", "1") !== "0";

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const problems = [];

for (const [w, h] of sizes) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 160)));
  page.on("pageerror", (e) => errors.push(e.message.slice(0, 160)));
  await page.goto(base + "/", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1200);
  const ids = await page.$$eval("main > section[id]", (els) => els.map((e) => e.id));
  for (const id of ids) {
    await page.evaluate((id) => {
      document.documentElement.style.scrollBehavior = "auto";
      document.getElementById(id).scrollIntoView();
    }, id);
    await page.waitForTimeout(700);
    const r = await page.evaluate((id) => {
      const sec = document.getElementById(id);
      const header = document.querySelector("header").getBoundingClientRect();
      const box = sec.getBoundingClientRect();
      const clipped = [...sec.querySelectorAll(".tile:not(.tile-flush)")]
        .filter((t) => t.scrollHeight > t.clientHeight + 2 || t.scrollWidth > t.clientWidth + 2)
        .map((t) => `${(t.querySelector("h1,h2,h3,p,blockquote")?.textContent ?? "tile").trim().slice(0, 40)} (+${t.scrollHeight - t.clientHeight}px)`);
      return {
        height: Math.round(box.height),
        screen: Math.round(innerHeight - header.height),
        coveredBy: Math.round(header.bottom - box.top),
        overflowX: document.documentElement.scrollWidth > innerWidth,
        clipped,
      };
    }, id);
    const tag = `${id} @${w}x${h}`;
    if (r.clipped.length) problems.push(`${tag}: clipped tiles: ${r.clipped.join(" | ")}`);
    if (w >= 1024 && r.height > r.screen + 2) problems.push(`${tag}: section ${r.height}px taller than screen ${r.screen}px`);
    if (r.coveredBy > 1) problems.push(`${tag}: header covers ${r.coveredBy}px of section`);
    if (r.overflowX) problems.push(`${tag}: horizontal overflow`);
    if (shots) await page.screenshot({ path: path.join(outDir, `${id}-${w}x${h}.png`) });
  }
  if (errors.length) problems.push(`@${w}x${h} console: ${[...new Set(errors)].join(" | ")}`);
  await page.close();
}
await browser.close();
console.log(problems.length ? problems.join("\n") : "All sections fit, nothing clipped, no overlap.");
