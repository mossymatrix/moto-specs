export const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function comparisonSlug(bikes) {
  const keys = bikes.map(b => b.slug);
  if (keys.length < 2 || keys.length > 4 || new Set(keys).size !== keys.length) return "";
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
