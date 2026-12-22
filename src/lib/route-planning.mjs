import { allSlugs, comparisonSlug, exampleComparisons } from "./comparison-routes.mjs";

export function comparisonCount(n) {
  const count = BigInt(n);
  let combinations = 1n;
  let total = 0n;
  for (let k = 1n; k <= 4n && k <= count; k++) {
    combinations = combinations * (count - k + 1n) / k;
    if (k >= 2n) total += combinations;
  }
  return total;
}

export function curatedSlugs(bikes) {
  return exampleComparisons(bikes).map(comparisonSlug);
}

export function prebuiltSlugs(bikes, mode) {
  if (mode === "server") return [];
  // The existing static deployment is intentionally a small demo; fail
  // before allocating a huge array if someone grows the catalog.
  if (comparisonCount(bikes.length) > 4029n) throw new Error("Static comparison budget exceeded; use the server experiment or redesign the export");
  return allSlugs(bikes);
}

export function discoverableSlugs(bikes, mode) {
  return mode === "server" ? curatedSlugs(bikes) : prebuiltSlugs(bikes, mode);
}
