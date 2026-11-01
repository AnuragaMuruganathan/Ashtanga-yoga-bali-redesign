// Builds the site's images from the original WordPress uploads, which live
// outside the repo so they are never committed or deployed.
//  - every image is resized to about twice its largest on-screen size
//    (never enlarged), stripped of metadata and saved as WebP
//  - the logo emblem is cropped from the full logo for small sizes
//  - a JPEG copy of the hero is written for Open Graph previews
// next.config.ts sets images.unoptimized, so these files are served as-is.
// Usage: node scripts/optimize-images.mjs [originalsDir]
import sharp from "sharp";
import { mkdir, stat } from "node:fs/promises";
import path from "node:path";

const originals = path.resolve(process.argv[2] ?? "../ashtangayogabali-originals");
const out = path.resolve("src/assets/img");
const QUALITY = 72;

// key: [path under the originals folder, max width in px]
const photos = {
  shalaPractice: ["wp/2020/11/Ashtanga-Yoga-student-in-Bali.jpg", 1440],
  group2026: ["wp/2026/05/aybrc-current-photo-2026.jpg", 1280],
  radhaTeaching: ["wp/2025/05/aybrc-new-photo.jpg", 800],
  pradhaTeaching: ["wp/2025/05/aybrc-new-photo-2.jpg", 800],
  studentsOnDaybed: ["wp/2025/05/student-of-ashtanga-yoga-bali-research-center.jpg", 1000],
  certificate: ["wp/2025/05/ashtanga-yoga-bali-student-certificate.jpg", 800],
  radhaAndPrem2020: ["wp/2020/02/Radha-and-Prem-2020.jpg", 800],
  pradha: ["wp/2018/06/Pradha-e1554620196359.jpeg", 800],
  bookCover: ["wp/2020/11/The-Only-Way-Out-is-In-Cover.jpg", 640],
  audiobook: ["wp/2023/12/the-only-way-out-is-in-audiobook.jpeg", 500],
  shantiSriLanka: ["wp/2021/07/The-Shanti-Foundation-in-Sri-Lanka.jpg", 1200],
  premPortrait: ["wp/2021/06/Anthony-Prem-Carlisi.jpg", 512],
  radhaPortrait: ["wp/2021/06/Heather-Radha-Carlisi.jpg", 512],
  premVisa: ["wp/2015/09/visa-app-pic-prem.jpeg", 600],
  ourShala: ["wp/2015/09/our-shala.jpg", 510],
  practiceStudent: ["wp/2021/01/Ashtanga-Yoga-Student.jpeg", 768],
  teacherTraining: ["wp/2021/06/Ashtanga-3-Week-Teacher-and-Lifestyle-Training.jpg", 1200],
  missionPrem: ["wp/2016/02/Ashtanga-yoga-bali-prem-ViktorBentley_2012-04-25_11.jpg", 800],
  renewRestart: ["wp/2026/09/renew-restart-aybrc-program.jpg", 800],
  pranayamaIntensive: ["wp/2026/09/ashtanga-pranayama-intensive-background.jpg", 800],
  summerProgram: ["wp/2026/05/special-summer-program.jpg", 800],
  beijingWorkshop: ["wp/2026/02/prem-radha-workshop-in-beijing.jpg", 800],
  shuttleCrew: ["wp/2016/02/radha-nyoman-sana-prem.jpg", 640],
  mandukaMats: ["wp/2021/01/Manduka-Mats-by-Ashtanga-Yoga-Bali.jpg", 800],
  lingzhi: ["wp/2021/01/Lingzhi.jpg", 800],
  youtubeChannel: ["wp/2024/09/youtube.png", 128],
  gurujiAdjustingPrem: ["wp/2015/09/Guruji-giving-Prem-adjustment-in-Rajkapotasana.jpg", 320],
  gurujiFamily: ["wp/2015/09/Guruji-his-wife-Amma-and-daughter-Saraswati.jpg", 228],
  encinitas1975: ["wp/2015/09/Old-photo-from-1975-Guruji-s-first-trip-to-Encinitas-California.jpg", 580],
  mysore1979: ["wp/2015/09/Prem-s-first-trip-to-Mysore-in-1979.jpg", 320],
  maui1980: ["wp/2015/09/The-Maui-Ashtanga-tribe-Guruji-s-tour-1980.jpg", 320],
  premBack: ["wp/2016/01/Prem-back-ViktorBentley.jpg", 795],
  premTeaching2018: ["wp/2018/06/AYRC_AP2018_080.jpg", 800],
  premCliff: ["wp/2016/01/prem-hand-balance-cliff.jpg", 795],
  withGwyneth: ["wp/2015/09/testimonial-Gwyneth-Paltrow.jpg", 318],
  withChrisMartin: ["wp/2016/02/Me-and-Chris-Martin-before-his-concert-2005.jpg", 800],
  withTimMiller: ["wp/2016/02/2016-02-16-0004-1.jpg", 800],
  davidWilliams: ["wp/2022/11/David-Williams.jpg", 640],
  withJois: ["wp/2016/02/us-with-Jois.jpg", 720],
  vasantLad: ["wp/2016/02/scan0029.jpg", 640],
  danOBrien: ["wp/2016/02/Olympic-Decathlon-Gold-Medalist-1996-Dan-OBrien.jpg", 640],
  radhaArchive: ["wp/2016/02/scan0010-1.jpg", 640],
  radhaFeetBehindHead: ["wp/2016/01/Radha-feet-behind-head-laying.jpg", 795],
  radhaViktor: ["wp/2016/01/radha-ViktorBentley.jpg", 640],
  radhaDscf: ["wp/2016/01/DSCF5217-5.jpg", 795],
  premAndShanti: ["wp/2021/07/Prem-and-Shanti.jpg", 512],
  premHoldingShanti: ["wp/2021/07/Prem-is-holding-Shanti.jpg", 512],
  shantiAndMom: ["wp/2021/07/Shanti-Carlisi-and-Mom.jpg", 512],
  shantiAndPolo: ["wp/2021/07/Shanti-Carlisi-and-Polo.jpg", 512],
  shantiGwyneth: ["wp/2021/07/Shanti-met-Gwyneth-Paltrow.jpg", 512],
  shantiCobra: ["wp/2021/07/Shanti-Carlisi-with-cobra-in-SriLanka.jpg", 512],
  shantiTigers: ["wp/2021/07/Shanti-Carlisi-with-Tigers.jpg", 512],
  shantiWedding: ["wp/2021/07/Shanti-at-Prem-and-Radha-Wedding.jpg", 512],
  shantiPortrait: ["wp/2021/07/Shanti-Carlisi.jpg", 512],
};

// The emblem is the left part of the logo, cropped to its ink.
const emblems = {
  emblem: "brand/logo.png",
  emblemLight: "brand/logo-light.png",
};

await mkdir(out, { recursive: true });
let before = 0;
let after = 0;

const report = async (key, src, file) => {
  const a = (await stat(src)).size;
  const b = (await stat(file)).size;
  before += a;
  after += b;
  console.log(`${key.padEnd(20)} ${String(Math.round(a / 1024)).padStart(5)} KB -> ${String(Math.round(b / 1024)).padStart(4)} KB`);
};

for (const [key, [file, width]] of Object.entries(photos)) {
  const src = path.join(originals, file);
  const dest = path.join(out, `${key}.webp`);
  await sharp(src).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: QUALITY, effort: 6 }).toFile(dest);
  await report(key, src, dest);
}

for (const [key, file] of Object.entries(emblems)) {
  const src = path.join(originals, file);
  const dest = path.join(out, `${key}.webp`);
  const left = await sharp(src).extract({ left: 0, top: 0, width: 236, height: 292 }).png().toBuffer();
  await sharp(left).trim().resize({ height: 160, withoutEnlargement: true }).webp({ quality: 90, alphaQuality: 90, effort: 6 }).toFile(dest);
  await report(key, src, dest);
}

// Open Graph previews need a JPEG.
const og = path.join(originals, photos.shalaPractice[0]);
await sharp(og).resize({ width: 1200 }).jpeg({ quality: 78, mozjpeg: true }).toFile(path.join(out, "og.jpg"));
await report("og", og, path.join(out, "og.jpg"));

console.log(`total ${Math.round(before / 1024)} KB -> ${Math.round(after / 1024)} KB`);
