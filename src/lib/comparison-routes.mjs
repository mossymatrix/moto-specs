export const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function comparisonSlug(bikes) {
  const keys = bikes.map(b => b.slug);
  if (keys.length < 2 || keys.length > 4 || new Set(keys).size !== keys.length ||
      keys.some(key => typeof key !== "string" || !key || key.includes("-vs-"))) return "";
  return keys.sort().join("-vs-");
}

export function pathFor(slug) {
  return slug ? base + "/compare/" + slug + "/" : base + "/";
}

export function label(b) {
  const trim = b.trim && b.trim !== "Standard" && !b.model.endsWith(" " + b.trim)
    ? " " + b.trim : "";
  const year = b.year_start === b.year_end ? b.year_start : b.year_start + "–" + b.year_end;
  return year + " " + b.make + " " + b.model + trim;
}

// Preserve the homepage examples, and use the same small allowlist for
// production discovery in server mode. Do not enumerate the catalog there.
export function exampleComparisons(bikes) {
  const candidates = [
    ["2023-yamaha-tenere-700", "2023-ktm-790-adventure"],
    ["2023-kawasaki-ninja-400-non-abs", "2023-yamaha-yzf-r3"],
    ["2023-aprilia-tuareg-660", "2023-yamaha-tenere-700", "2023-ktm-790-adventure"],
  ];
  const bySlug = new Map(bikes.map(bike => [bike.slug, bike]));
  return candidates.map(keys => keys.map(key => bySlug.get(key))).filter(group => group.every(Boolean));
}

// The same canonical URL format works without generating every possible
// group. Resolve at most four lookups using a catalog index built once.
export function createGroupResolver(bikes) {
  const bySlug = new Map(bikes.map(bike => [bike.slug, bike]));
  return function resolve(slug) {
    if (typeof slug !== "string" || !slug) return null;
    const keys = slug.split("-vs-");
    if (keys.length < 2 || keys.length > 4) return null;
    const group = keys.map(key => bySlug.get(key));
    return group.every(Boolean) && comparisonSlug(group) === slug ? group : null;
  };
}

export function allSlugs(bikes) {
  const results = [];
  function visit(start, group) {
    if (group.length >= 2) results.push(comparisonSlug(group));
    if (group.length === 4) return;
    for (let i = start; i < bikes.length; i++) visit(i + 1, [...group, bikes[i]]);
  }
  visit(0, []);
  return results;
}
