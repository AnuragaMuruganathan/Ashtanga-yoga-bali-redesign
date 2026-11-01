// One-off audit helper: pulls the public HTML of the original WordPress site,
// writes an ordered block outline of each page's <main> to .content-raw/, and
// downloads every referenced upload (original size) into src/assets/wp/.
// Usage: node scripts/extract-wp.mjs [slug ...]
import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";

const ORIGIN = "https://www.ashtangayogabali.com";
const ROOT = path.resolve(import.meta.dirname, "..");
const RAW = path.join(ROOT, ".content-raw");
const ASSETS = path.join(ROOT, "src", "assets", "wp");
const UA = { "User-Agent": "Mozilla/5.0 (AYBRC redesign content audit)" };

const PAGES = [
  "", "about-us", "about-us/prem", "about-us/radha", "about-us/our-shala",
  "about-us/testimonials", "about-us/mission", "shanti-foundation",
  "the-only-way-out-is-in", "practice-intensive", "teacher-intensive-course",
  "renew-restart", "ashtanga-pranayama-intensive", "special-program",
  "ashtanga-yoga-workshop-beijing", "ashtanga-private-consultations", "faq",
  "bali", "shuttle-and-travel-service", "gallery", "network", "free-download",
  "videos", "podcast",
  // legacy (read only to decide redirects)
  "what-we-offer", "teachers", "what-we-offer/3-week-advanced-ashtanga-teacher-immersion",
  "teaching-apprenticeship-program", "meditation-pranayama-and-tantra-private-work",
  "womens-support-consultations", "pranayama-intensives-with-meditation",
  "radiant-living", "ayurvedic-lifestyle-cooking-classes",
  "welcoming-international-tour-groups", "guide-for-chinese-students",
];

const decode = (s) =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&hellip;/g, "…").replace(/&ndash;/g, "–").replace(/&mdash;/g, "—")
    .replace(/&rsquo;/g, "’").replace(/&lsquo;/g, "‘").replace(/&rdquo;/g, "”").replace(/&ldquo;/g, "“");

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}=("([^"]*)"|'([^']*)')`, "i"));
  return m ? decode(m[2] ?? m[3] ?? "") : null;
};

const uploadKey = (url) => {
  const m = url.match(/\/wp-content\/uploads\/(.+?\.(?:jpe?g|png|webp|gif|pdf))/i);
  if (!m) return null;
  return decodeURIComponent(m[1]).replace(/-\d+x\d+(\.\w+)$/, "$1");
};

function outline(html) {
  let main = html.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? "";
  main = main.replace(/<(script|style|noscript|svg)[\s\S]*?<\/\1>/gi, "");
  // Trustindex review widget is captured separately.
  const blocks = [];
  const uploads = new Set();
  let text = "";
  let linkHref = null;
  const flush = (type = "p") => {
    const t = text.replace(/\s+/g, " ").trim();
    if (t) blocks.push({ type, text: t });
    text = "";
  };
  const re = /<\/?([a-z0-9]+)([^>]*)>|([^<]+)/gi;
  let m;
  const stack = [];
  while ((m = re.exec(main))) {
    if (m[3]) { text += decode(m[3]); continue; }
    const closing = m[0][1] === "/";
    const tag = m[1].toLowerCase();
    const raw = m[0];
    if (/^h[1-6]$/.test(tag)) {
      if (!closing) { flush(); stack.push(tag); } else { flush(tag); stack.pop(); }
    } else if (["p", "li", "div", "section", "tr", "td", "blockquote", "figcaption", "dt", "dd"].includes(tag)) {
      flush(tag === "li" && closing ? "li" : "p");
    } else if (tag === "br") {
      text += "\n";
    } else if (tag === "a") {
      if (!closing) { flush(); linkHref = attr(raw, "href"); }
      else {
        const t = text.replace(/\s+/g, " ").trim();
        if (linkHref && !/wp-content\/uploads\/.+\.(jpe?g|png|webp|gif)$/i.test(linkHref)) {
          blocks.push({ type: "link", text: t, href: linkHref.replace(ORIGIN, "") });
          text = "";
        } else flush();
        linkHref = null;
      }
    } else if (tag === "img") {
      const src = attr(raw, "data-src") || attr(raw, "src") || "";
      const key = uploadKey(src);
      if (key) { uploads.add(key); flush(); blocks.push({ type: "img", src: key, alt: attr(raw, "alt") || "" }); }
    } else if (tag === "iframe") {
      flush();
      blocks.push({ type: "iframe", src: attr(raw, "data-src") || attr(raw, "src") });
    }
    // background images in inline styles / data attributes
    for (const u of raw.matchAll(/https?:\/\/www\.ashtangayogabali\.com\/wp-content\/uploads\/[^"')\s,]+/g)) {
      const key = uploadKey(u[0]);
      if (key && tag !== "img") { uploads.add(key); blocks.push({ type: "bg", src: key }); }
    }
  }
  flush();
  // collapse consecutive duplicates
  const out = blocks.filter((b, i) => !(i && JSON.stringify(b) === JSON.stringify(blocks[i - 1])));
  return { blocks: out, uploads: [...uploads] };
}

async function exists(p) { try { await access(p); return true; } catch { return false; } }

async function download(key) {
  const dest = path.join(ASSETS, key);
  if (await exists(dest)) return "cached";
  const res = await fetch(`${ORIGIN}/wp-content/uploads/${key.split("/").map(encodeURIComponent).join("/")}`, { headers: UA });
  if (!res.ok) return `HTTP ${res.status}`;
  await mkdir(path.dirname(dest), { recursive: true });
  await writeFile(dest, Buffer.from(await res.arrayBuffer()));
  return "ok";
}

const only = process.argv.slice(2);
await mkdir(RAW, { recursive: true });
const report = [];
for (const slug of only.length ? only : PAGES) {
  const url = `${ORIGIN}/${slug ? slug + "/" : ""}`;
  const res = await fetch(url, { headers: UA });
  const html = await res.text();
  const title = decode(html.match(/<title>([^<]*)<\/title>/i)?.[1] ?? "");
  const description = attr(html.match(/<meta name="description"[^>]*>/i)?.[0] ?? "", "content");
  const { blocks, uploads } = outline(html);
  const results = {};
  for (const key of uploads) results[key] = await download(key);
  const name = (slug || "home").replaceAll("/", "__");
  await writeFile(path.join(RAW, `${name}.json`), JSON.stringify({ url, status: res.status, title, description, uploads: results, blocks }, null, 2));
  report.push(`${res.status} /${slug} — ${blocks.length} blocks, ${uploads.length} uploads${Object.values(results).some((r) => r.startsWith("HTTP")) ? " (some failed)" : ""}`);
}
console.log(report.join("\n"));
