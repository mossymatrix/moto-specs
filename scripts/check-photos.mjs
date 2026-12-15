import bikes from "../src/data/bikes.verified.json" with { type: "json" };
import photos from "../src/data/photos.json" with { type: "json" };
import { checkPhotos } from "./lib/photo-review.mjs";

const failures = await checkPhotos(bikes, photos);
if (failures.length) {
  console.error("Photo release check failed\n" + failures.join("\n"));
  process.exitCode = 1;
} else console.log("Photo release check passed for " + bikes.length + " bikes.");
