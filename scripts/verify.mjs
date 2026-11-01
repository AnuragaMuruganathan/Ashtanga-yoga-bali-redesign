// Visual + functional smoke test against a running server.
// Usage: node scripts/verify.mjs [baseUrl] [outDir] [--routes=/,/faq/] [--widths=1440,390]
// For every route and width: full-page screenshot, horizontal-overflow check,
// console errors, failed requests and broken internal links.
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const args = process.argv.slice(2);
const flag = (name) => args.find((a) => a.startsWith(`--${name}=`))?.split("=")[1];
const [base = "http://localhost:3100", outDir = "verify-out"] = args.filter((a) => !a.startsWith("--"));

const ROUTES = flag("routes")?.split(",") ?? ["/", "/does-not-exist/"];
const WIDTHS = (flag("widths") ?? "1440,1024,768,390").split(",").map(Number);
const shots = flag("shots") !== "0";

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const problems = [];
const internalLinks = new Set();

for (const width of WIDTHS) {
  const context = await browser.newContext({ viewport: { width, height: width < 600 ? 844 : 900 }, deviceScaleFactor: 1 });
  for (const route of ROUTES) {
    const page = await context.newPage();
    const errors = [];
    page.on("console", (m) => m.type() === "error" && errors.push(`console: ${m.text().slice(0, 200)}`));
    page.on("pageerror", (e) => errors.push(`pageerror: ${e.message.slice(0, 200)}`));
    page.on("requestfailed", (r) => {
      const u = r.url();
      if (!/youtube|ytimg|spotify|podcasts\.apple|google|doubleclick/.test(u)) errors.push(`requestfailed: ${u} ${r.failure()?.errorText}`);
    });
    page.on("response", (r) => {
      const u = r.url();
      if (r.status() >= 400 && u.startsWith(base) && !(route === "/does-not-exist/" && u.endsWith(route))) errors.push(`HTTP ${r.status()}: ${u}`);
    });
    try {
      await page.goto(base + route, { waitUntil: "domcontentloaded", timeout: 45000 });
      await page.waitForLoadState("load", { timeout: 8000 }).catch(() => {});
    } catch (e) {
      problems.push(`${route} @${width}\n  navigation failed: ${e.message.split("\n")[0]}`);
      await page.close();
      continue;
    }
    await page.waitForTimeout(600);
    // Scroll through so scroll-triggered reveals and lazy images settle.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(900);
    const overflow = await page.evaluate(() => {
      const doc = document.documentElement;
      if (doc.scrollWidth <= window.innerWidth) return null;
      const offenders = [...document.querySelectorAll("body *")]
        .filter((el) => el.getBoundingClientRect().right > window.innerWidth + 1)
        .slice(0, 5)
        .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)}`);
      return { scrollWidth: doc.scrollWidth, offenders };
    });
    if (overflow) errors.push(`overflow ${overflow.scrollWidth}px: ${overflow.offenders.join(" | ")}`);
    const hidden = await page.evaluate(() =>
      [...document.querySelectorAll("main h1, main h2, main p")].filter((el) => getComputedStyle(el).opacity === "0").length,
    );
    if (hidden) errors.push(`${hidden} text elements still at opacity 0 after scrolling`);
    if (width === WIDTHS[0]) {
      for (const href of await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")))) {
        if (href && href.startsWith("/")) internalLinks.add(href.split("#")[0]);
        if (href === "#" || href === "") errors.push(`placeholder link`);
      }
    }
    if (shots) {
      const name = `${route === "/" ? "home" : route.replaceAll("/", "_").replace(/^_|_$/g, "")}-${width}.png`;
      // Very tall pages (the gallery on phones) exceed the capture limit; keep the first screens.
      await page.screenshot({ path: path.join(outDir, name), fullPage: true }).catch(() => page.screenshot({ path: path.join(outDir, name) }));
    }
    if (errors.length) problems.push(`${route} @${width}\n  ${[...new Set(errors)].join("\n  ")}`);
    await page.close();
  }
  await context.close();
}

// Internal link check (follows redirects).
const ctx = await browser.newContext();
for (const href of internalLinks) {
  const res = await ctx.request.get(base + href, { maxRedirects: 5 });
  if (res.status() >= 400) problems.push(`broken internal link ${href} -> ${res.status()}`);
}
await browser.close();

console.log(`Checked ${ROUTES.length} routes x ${WIDTHS.length} widths, ${internalLinks.size} internal links.`);
console.log(problems.length ? problems.join("\n") : "No problems found.");
