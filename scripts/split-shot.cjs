// Audit helper: slices a tall full-page screenshot into side-by-side columns
// so a whole page can be reviewed in one image. Usage: node scripts/split-shot.cjs file.png [sliceHeight]
const sharp = require("sharp");
(async () => {
  const [file, slice = "1700"] = process.argv.slice(2);
  const h = Number(slice);
  const m = await sharp(file).metadata();
  const n = Math.ceil(m.height / h);
  const cols = await Promise.all(
    Array.from({ length: n }, (_, i) =>
      sharp(file).extract({ left: 0, top: i * h, width: m.width, height: Math.min(h, m.height - i * h) }).toBuffer(),
    ),
  );
  const gap = 16;
  await sharp({ create: { width: n * (m.width + gap), height: h, channels: 3, background: "#888" } })
    .composite(cols.map((input, i) => ({ input, left: i * (m.width + gap), top: 0 })))
    .png()
    .toBuffer()
    .then((b) => sharp(b).resize({ width: Math.min(1800, n * (m.width + gap)) })
    .jpeg({ quality: 70 })
    .toFile(file.replace(".png", "-cols.jpg")));
  console.log(n, "columns");
})();
