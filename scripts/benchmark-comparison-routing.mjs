import { readFileSync } from "node:fs";
import { performance } from "node:perf_hooks";
import { gzipSync } from "node:zlib";
import { comparisonSlug, createGroupResolver } from "../src/lib/comparison-routes.mjs";
import { comparisonCount, prebuiltSlugs } from "../src/lib/route-planning.mjs";
const existing = JSON.parse(readFileSync("src/data/bikes.verified.json", "utf8"));
const photos = JSON.parse(readFileSync("src/data/demo-photos.json", "utf8"));
const publicCatalog = existing.map(record => {
  const bike = { ...record };
  delete bike.verification;
  delete bike.market;
  const photo = photos[bike.slug];
  return { ...bike, photoFile: photo.file, credit: "Photo · " + photo.credit, creditUrl: photo.source };
});
const payload = Buffer.from(JSON.stringify(publicCatalog));
console.log("Current catalog JSON:", payload.length, "bytes; gzip:", gzipSync(payload).length, "bytes");
console.log("Estimated 1,000-record JSON (current mean size, uncompressed, not measured network payload):",
  Math.round(payload.length * 1000 / existing.length), "bytes");
for (const n of [18, 30, 40, 1000]) {
  console.log(n + " bikes:", comparisonCount(n).toString(), "possible paths");
}
// Identities only. No synthetic spec is shipped or presented as real.
const fixture = Array.from({ length: 1000 }, (_, i) => ({ id: i, slug: "fixture-" + String(i).padStart(4, "0") }));
const lookups = Array.from({ length: 100000 }, (_, i) => comparisonSlug([fixture[i % 1000],
  fixture[(i + 123) % 1000], fixture[(i + 456) % 1000], fixture[(i + 789) % 1000]]));
const start = performance.now();
const resolve = createGroupResolver(fixture);
if (prebuiltSlugs(fixture, "server").length !== 0) throw new Error("Unexpected prebuilt paths");
const indexMs = performance.now() - start;
const t = performance.now();
for (const key of lookups) if (!resolve(key)) throw new Error("Invalid fixture route");
const ms = performance.now() - t;
console.log("1,000-key index and server plan:", indexMs.toFixed(2), "ms, no prebuilt paths");
console.log("100,000 four-bike lookups:", ms.toFixed(2), "ms (in-process only)");
