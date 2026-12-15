// Build private delivery copies from original files. Never process a previous export.
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { join, parse } from "node:path";
import sharp from "sharp";
import bikes from "../src/data/bikes.verified.json" with { type: "json" };

// Source SHA-256 prefix -> percentage margins (left, top, right, bottom).
// Replacements get the entire frame until their composition has been reviewed.
const margins = new Map([
  ["db444eeca138", [5, 8, 8, 6]], // Street Triple S
  ["b9f09304a4fa", [0, 12, 0, 12]], // Tuareg 660
  ["bbee6caa63d3", [9, 12, 10, 12]], // F 850 GS
  ["069aeb804c67", [0, 6, 0, 6]], // G 310 R
  ["85512771083c", [0, 10, 0, 2]], // CBR500R
  ["1e1bcd1c5016", [0, 7, 0, 6]], // KLR 650
  ["faddb704780c", [0, 8, 0, 5]], // Ninja 400
  ["308a898c9fce", [6, 7, 8, 5]], // Tiger 900 GT
]);

const folder = process.argv[2];
if (!folder) throw Error("Pass the extracted originals/images directory");
const files = await readdir(folder);
const dest = "public/review-bikes";
await mkdir(dest, { recursive: true });
if ((await readdir(dest)).length) throw Error("Use an empty review directory to avoid stale assets");

const manifest = {};
for (const { slug } of bikes) {
  const matches = files.filter(file => parse(file).name === slug && /\.(webp|jpe?g|png)$/i.test(file));
  if (matches.length !== 1) throw Error("Expected one image for " + slug);
  const name = matches[0];
  const original = await readFile(join(folder, name));
  const key = createHash("sha256").update(original).digest("hex").slice(0, 12);
  const image = sharp(original);
  const { width, height } = await image.metadata();
  const crop = margins.get(key);
  if (crop) {
    const [left, top, right, bottom] = crop.map((percent, i) =>
      Math.floor(percent * (i % 2 ? height : width) / 100));
    image.extract({ left, top, width: width - left - right, height: height - top - bottom });
  }
  const delivery = await image.resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 90, alphaQuality: 100, effort: 5 }).toBuffer();
  const keepOriginal = !crop && original.length <= delivery.length;
  const file = keepOriginal ? name : slug + ".webp";
  await writeFile(join(dest, file), keepOriginal ? original : delivery);
  manifest[slug] = { file };
}
await writeFile(join(dest, "frames.json"), JSON.stringify(manifest));
