// Density audit: finds vertical bands in <main> with no visible content
// (text, images, iframes, form controls) and reports the largest per page.
// Usage: node scripts/gaps.mjs [baseUrl] [--width=1440] [--min=96] [--routes=/,/faq/]
import { chromium } from "playwright";

const args = process.argv.slice(2);
const flag = (name, d) => args.find((a) => a.startsWith(`--${name}=`))?.split("=")[1] ?? d;
const base = args.find((a) => !a.startsWith("--")) ?? "http://localhost:4791";
const width = Number(flag("width", "1440"));
const min = Number(flag("min", "96"));
const routes = flag("routes", "")
  ? flag("routes").split(",")
  : ["/"];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height: 900 } });
for (const route of routes) {
  await page.goto(base + route, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(700);
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(400);
  const gaps = await page.evaluate((min) => {
    const main = document.querySelector("main");
    const boxes = [];
    const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    const seen = new Set();
    while (walker.nextNode()) {
      const n = walker.currentNode;
      let el = n.nodeType === 3 ? n.parentElement : n;
      if (n.nodeType === 3 && !n.textContent.trim()) continue;
      if (n.nodeType === 1 && !["IMG", "IFRAME", "INPUT", "TEXTAREA", "BUTTON", "VIDEO", "HR"].includes(el.tagName)) continue;
      const cs = getComputedStyle(el);
      if (cs.visibility === "hidden" || cs.display === "none") continue;
      const r = n.nodeType === 3 ? (() => { const rg = document.createRange(); rg.selectNodeContents(n); return rg.getBoundingClientRect(); })() : el.getBoundingClientRect();
      if (r.height < 1 || r.width < 1) continue;
      const key = `${Math.round(r.top)}-${Math.round(r.bottom)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const label = (n.nodeType === 3 ? n.textContent.trim() : el.tagName + (el.alt ? `:${el.alt}` : "")).slice(0, 40);
      boxes.push({ top: r.top + scrollY, bottom: r.bottom + scrollY, label });
    }
    boxes.sort((a, b) => a.top - b.top);
    const out = [];
    let reach = boxes[0]?.bottom ?? 0, last = boxes[0];
    for (const b of boxes.slice(1)) {
      if (b.top - reach > min) out.push({ gap: Math.round(b.top - reach), after: last.label, before: b.label, at: Math.round(reach) });
      if (b.bottom > reach) { reach = b.bottom; last = b; }
    }
    const mainBox = main.getBoundingClientRect();
    return { gaps: out.sort((a, b) => b.gap - a.gap).slice(0, 4), height: Math.round(mainBox.height) };
  }, min);
  console.log(`${route} (${gaps.height}px)` + (gaps.gaps.length ? "" : "  ok"));
  for (const g of gaps.gaps) console.log(`   ${g.gap}px at ${g.at}: "${g.after}" → "${g.before}"`);
}
await browser.close();
