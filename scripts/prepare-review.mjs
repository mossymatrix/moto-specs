// Copy the sources verbatim. Only the card viewport crops the margins.
import { copyFile, mkdir, readdir, writeFile } from "node:fs/promises";
import { join, parse } from "node:path";
import sharp from "sharp";
import bikes from "../src/data/bikes.verified.json" with { type: "json" };

const folder = process.argv[2];
if (!folder) throw Error("Pass the extracted originals/images directory");
const files = await readdir(folder);
const dest = "public/review-bikes";
await mkdir(dest, { recursive: true });
if ((await readdir(dest)).length) throw Error("Use an empty review directory to avoid stale assets");

// Left, top, right, bottom percentages for the selected originals. Leave room around mirrors and tires.
const crops = {
  "2018-triumph-street-triple-s": [10, 9, 87, 92],
  "2021-ducati-multistrada-950": [3, 4, 95, 100],
  "2022-honda-africa-twin-standard-manual": [0, 3, 100, 99],
  "2023-aprilia-tuareg-660": [0, 13, 100, 87],
  "2023-bmw-f-850-gs-premium-package": [12, 14, 90, 85],
  "2023-bmw-g-310-r": [3, 9, 97, 90],
  "2023-ducati-panigale-v2": [1, 14, 99, 100],
  "2023-honda-cbr500r-abs": [0, 16, 100, 98],
  "2023-husqvarna-701-enduro": [3, 0, 97, 92],
  "2023-kawasaki-klr-650-non-abs": [2, 8, 98, 93],
  "2023-kawasaki-ninja-400-non-abs": [4, 12, 96, 92],
  "2023-ktm-790-adventure": [3, 3, 95, 97],
  "2023-ktm-rc-390": [3, 0, 99, 91],
  "2023-suzuki-gsx250r-abs": [2, 7, 97, 92],
  "2023-suzuki-v-strom-650": [2, 0, 99, 100],
  "2023-triumph-tiger-900-gt": [10, 8, 87, 94],
  "2023-yamaha-tenere-700": [1, 6, 99, 94],
  "2023-yamaha-yzf-r3": [0, 7, 100, 99],
};

const manifest = {};
for (const { slug } of bikes) {
  const matches = files.filter(file => parse(file).name === slug && /\.(webp|jpe?g|png)$/i.test(file));
  if (matches.length !== 1) throw Error("Expected one image for " + slug);
  const file = matches[0];
  const path = join(folder, file);
  const { width, height } = await sharp(path).metadata();
  manifest[slug] = { file, width, height, crop: crops[slug] ?? [0, 0, 100, 100] };
  await copyFile(path, join(dest, file));
}
await writeFile(join(dest, "frames.json"), JSON.stringify(manifest));
