// Builds web-ready event images from your full-size originals.
//
//   originals/events/<sport>/<slug>/IMG_0001.jpg ...   (your full-size photos, NOT published)
//   originals/events/<sport>/<slug>/cover.jpg          (optional; otherwise the first photo is the cover)
//
// Output (published):
//   public/events/<sport>/<slug>/preview/*.jpg   low-res, watermarked (shown on the site)
//   public/events/<sport>/<slug>/download/*.jpg  higher quality (the Download button)
//   public/events/<sport>/<slug>/cover.jpg       card image
//
// Run:  npm run events          (only new/changed photos)
//       npm run events -- --force   (rebuild everything)

import sharp from "sharp";
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// ---------- settings you may want to change ----------
const PREVIEW_MAX_EDGE = 1000;   // px, longest side of the low-res preview
const PREVIEW_QUALITY = 70;      // JPEG quality for previews
const DOWNLOAD_MAX_EDGE = 3000;  // px, longest side of the download (smaller originals are not enlarged)
const DOWNLOAD_QUALITY = 88;     // JPEG quality for downloads
const WATERMARK_DOWNLOADS = true; // false = downloads have no watermark
const WATERMARK_WIDTH = 0.18;    // watermark width as a share of image width
const WATERMARK_MARGIN = 0.025;  // distance from the bottom-right corner
// -----------------------------------------------------

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const inputRoot = path.join(root, "originals", "events");
const outputRoot = path.join(root, "public", "events");
const force = process.argv.includes("--force");
const IMAGE = /\.(jpe?g|png|webp)$/i;

const watermarkPath = [
  path.join(root, "originals", "watermarks", "frame-sport-watermark-transparent.png"),
  path.join(root, "public", "images", "watermarks", "frame-sport-watermark-transparent.png")
].find(existsSync);

if (!watermarkPath) {
  console.error("Watermark not found. Put frame-sport-watermark-transparent.png in originals/watermarks/ or public/images/watermarks/.");
  process.exit(1);
}
if (!existsSync(inputRoot)) {
  console.error(`Nothing to do: ${path.relative(root, inputRoot)} does not exist.`);
  process.exit(1);
}

const subdirs = async (dir) =>
  (await fs.readdir(dir, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name);

const safeName = (file) =>
  path.parse(file).name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "photo";

async function isUpToDate(input, output) {
  if (force || !existsSync(output)) return false;
  const [a, b] = await Promise.all([fs.stat(input), fs.stat(output)]);
  return b.mtimeMs >= a.mtimeMs;
}

async function render(input, output, { maxEdge, quality, watermark }) {
  // Resize and apply the camera's rotation, keep raw pixels so we only JPEG-encode once.
  const { data, info } = await sharp(input)
    .rotate()
    .resize({ width: maxEdge, height: maxEdge, fit: "inside", withoutEnlargement: true })
    .removeAlpha()
    .toColourspace("srgb")
    .raw()
    .toBuffer({ resolveWithObject: true });

  let pipeline = sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } });

  if (watermark) {
    const mark = await sharp(watermarkPath)
      .resize({ width: Math.max(1, Math.round(info.width * WATERMARK_WIDTH)) })
      .png()
      .toBuffer({ resolveWithObject: true });
    const margin = Math.round(info.width * WATERMARK_MARGIN);
    pipeline = pipeline.composite([{
      input: mark.data,
      left: Math.max(0, info.width - mark.info.width - margin),
      top: Math.max(0, info.height - mark.info.height - margin)
    }]);
  }

  await fs.mkdir(path.dirname(output), { recursive: true });
  await pipeline.jpeg({ quality }).toFile(output);
}

let made = 0, skipped = 0, failed = 0;

for (const sport of await subdirs(inputRoot)) {
  for (const slug of await subdirs(path.join(inputRoot, sport))) {
    const inDir = path.join(inputRoot, sport, slug);
    const outDir = path.join(outputRoot, sport, slug);
    const files = (await fs.readdir(inDir)).filter((f) => IMAGE.test(f)).sort();
    const seen = new Set();
    console.log(`\n${sport}/${slug}: ${files.length} file(s)`);

    for (const file of files) {
      const input = path.join(inDir, file);
      try {
        if (/^cover\./i.test(file)) {
          const out = path.join(outDir, "cover.jpg");
          if (await isUpToDate(input, out)) { skipped++; continue; }
          await render(input, out, { maxEdge: PREVIEW_MAX_EDGE, quality: PREVIEW_QUALITY, watermark: true });
          console.log("  cover");
          made++;
          continue;
        }

        const name = safeName(file);
        if (seen.has(name)) { console.warn(`  Skipped ${file}: another file already uses the name "${name}"`); continue; }
        seen.add(name);

        const preview = path.join(outDir, "preview", `${name}.jpg`);
        const download = path.join(outDir, "download", `${name}.jpg`);
        if ((await isUpToDate(input, preview)) && (await isUpToDate(input, download))) { skipped++; continue; }

        await render(input, preview, { maxEdge: PREVIEW_MAX_EDGE, quality: PREVIEW_QUALITY, watermark: true });
        await render(input, download, { maxEdge: DOWNLOAD_MAX_EDGE, quality: DOWNLOAD_QUALITY, watermark: WATERMARK_DOWNLOADS });
        console.log(`  ${name}`);
        made++;
      } catch (err) {
        failed++;
        console.error(`  FAILED ${file}: ${err.message}`);
      }
    }
  }
}

console.log(`\nDone. Created ${made}, unchanged ${skipped}, failed ${failed}.`);
console.log("Next: make sure each event is listed in src/data/galleries.js, then run npm run dev.");
if (failed) process.exitCode = 1;
