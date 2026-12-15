// Copy the sources verbatim. Preserve the entire frame.
import { copyFile, mkdir, readdir, writeFile } from "node:fs/promises";
import { join, parse } from "node:path";
import bikes from "../src/data/bikes.verified.json" with { type: "json" };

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
  const file = matches[0];
  const path = join(folder, file);
  manifest[slug] = { file };
  await copyFile(path, join(dest, file));
}
await writeFile(join(dest, "frames.json"), JSON.stringify(manifest));
