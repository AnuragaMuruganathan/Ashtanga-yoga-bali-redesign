// Audit helper: builds a labelled contact sheet of images for visual review.
// Usage: node scripts/contact-sheet.mjs out.jpg img1 img2 ...
import sharp from "sharp";
import path from "node:path";

const [out, ...files] = process.argv.slice(2);
const W = 360, H = 270, COLS = 4, LABEL = 22;
const tiles = await Promise.all(
  files.map(async (f, i) => {
    const meta = await sharp(f).metadata();
    const img = await sharp(f).resize(W, H, { fit: "contain", background: "#eee" }).toBuffer();
    const name = `${i + 1}. ${path.basename(f)} ${meta.width}x${meta.height}`.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const label = Buffer.from(`<svg width="${W}" height="${LABEL}"><rect width="100%" height="100%" fill="#fff"/><text x="4" y="15" font-size="12" font-family="Arial">${name.slice(0, 58)}</text></svg>`);
    return { img, label, i };
  }),
);
const rows = Math.ceil(tiles.length / COLS);
const composite = tiles.flatMap(({ img, label, i }) => {
  const left = (i % COLS) * W, top = Math.floor(i / COLS) * (H + LABEL);
  return [{ input: img, left, top }, { input: label, left, top: top + H }];
});
await sharp({ create: { width: COLS * W, height: rows * (H + LABEL), channels: 3, background: "#fff" } })
  .composite(composite).jpeg({ quality: 80 }).toFile(out);
console.log(out);
