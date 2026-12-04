import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import galleries, { sports } from "../data/galleries.js";

const IMAGE = /\.(jpe?g|png|webp)$/i;
const numeric = (a, b) => a.localeCompare(b, undefined, { numeric: true });

export function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

async function loadEvent(e) {
  const base = `events/${e.sport}/${e.slug}`;
  const previewDir = path.join(process.cwd(), "public", base, "preview");
  const files = fs.existsSync(previewDir)
    ? fs.readdirSync(previewDir).filter((f) => IMAGE.test(f)).sort(numeric)
    : [];

  const photos = await Promise.all(
    files.map(async (f) => {
      const { width, height } = await sharp(path.join(previewDir, f)).metadata();
      return {
        width,
        height,
        preview: `/${base}/preview/${encodeURIComponent(f)}`,
        download: `/${base}/download/${encodeURIComponent(f)}`,
        filename: `${e.slug}-${f}`
      };
    })
  );

  const coverFile = path.join(process.cwd(), "public", base, "cover.jpg");
  const cover = fs.existsSync(coverFile) ? `/${base}/cover.jpg` : photos[0]?.preview ?? null;
  const count = photos.length;

  if (count === 0) {
    console.warn(`[events] "${e.title}" has no photos yet. Add originals and run: npm run events`);
  }

  return {
    ...e,
    sportName: sports.find((s) => s.slug === e.sport)?.name ?? e.sport,
    dateLabel: formatDate(e.date),
    count,
    countLabel: `${count} photo${count === 1 ? "" : "s"}`,
    cover,
    photos
  };
}

// All events that have photos, newest match first.
export async function getEvents() {
  const all = await Promise.all(galleries.map(loadEvent));
  return all
    .filter((e) => e.count > 0)
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? "") || a.title.localeCompare(b.title));
}

// The most recently uploaded event (for the home page message).
export function latestAdded(events) {
  return [...events].sort((a, b) =>
    (b.added ?? b.date ?? "").localeCompare(a.added ?? a.date ?? "")
  )[0] ?? null;
}
