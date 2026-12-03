
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, "../..");

const inputFolder = path.join(root, "public/images");
const outputFolder = path.join(root, "public/watermarked");

const watermarkPath = path.join(
  inputFolder,
  "watermarks",
  "frame-sport-watermark-transparent.png"
);

const supportedExtensions = [".jpg", ".jpeg", ".png", ".webp"];

await fs.access(watermarkPath);
await fs.mkdir(outputFolder, { recursive: true });

async function processFolder(folder) {
  const entries = await fs.readdir(folder, { withFileTypes: true });

  for (const entry of entries) {
    const inputPath = path.join(folder, entry.name);

    if (entry.isDirectory()) {
      // Don't process the watermark folder itself
      if (entry.name.toLowerCase() === "watermarks") continue;

      await processFolder(inputPath);
      continue;
    }

    if (!entry.isFile()) continue;

    const extension = path.extname(entry.name).toLowerCase();

    if (!supportedExtensions.includes(extension)) continue;

    try {
      const relativePath = path.relative(inputFolder, inputPath);
      const outputPath = path.join(outputFolder, relativePath);

      await fs.mkdir(path.dirname(outputPath), { recursive: true });

      const image = sharp(inputPath);
      const metadata = await image.metadata();

      if (!metadata.width || !metadata.height) {
        console.log(`Skipping invalid image: ${relativePath}`);
        continue;
      }

      const watermarkWidth = Math.round(metadata.width * 0.18);

      const watermark = await sharp(watermarkPath)
        .resize({ width: watermarkWidth })
        .png()
        .toBuffer();

      const output = image.composite([
        {
          input: watermark,
          gravity: "southeast",
          blend: "over",
          left: Math.round(metadata.width * 0.025),
          top: Math.round(metadata.height * 0.025)
        }
      ]);

      switch (extension) {
        case ".jpg":
        case ".jpeg":
          await output.jpeg({ quality: 90 }).toFile(outputPath);
          break;

        case ".png":
          await output.png().toFile(outputPath);
          break;

        case ".webp":
          await output.webp({ quality: 90 }).toFile(outputPath);
          break;
      }

      console.log(`Watermarked: ${relativePath}`);
    } catch (error) {
      console.error(`Failed: ${inputPath}`, error.message);
    }
  }
}

await processFolder(inputFolder);

console.log("\nFrameSport watermarking complete!");
