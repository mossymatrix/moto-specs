import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

export function reviewIssues(entry) {
  if (!entry) return ["no rights record"];
  const issues = [];
  if (entry.approved !== true || entry.kind !== "photograph" || entry.variantConfirmed !== true)
    issues.push("confirm real photograph, exact year and trim, and approval");
  for (const key of ["creator", "license", "permissionEvidence", "source", "reviewedOn", "sha256"]) {
    if (typeof entry[key] !== "string" || !entry[key].trim()) issues.push("missing " + key);
  }
  if (entry.reviewedOn && (!/^\d{4}-\d\d-\d\d$/.test(entry.reviewedOn) ||
      !Number.isFinite(Date.parse(entry.reviewedOn)) ||
      new Date(entry.reviewedOn).toISOString().slice(0,10) !== entry.reviewedOn ||
      Date.parse(entry.reviewedOn) > Date.now())) issues.push("invalid review date");
  if (entry.portfolioWebUse !== true) issues.push("web reuse not cleared");
  if (entry.creditRequired !== false && (entry.creditRequired !== true || !entry.credit?.trim()))
    issues.push("confirm credit requirement and supply public credit when required");
  if (entry.creditUrl && !/^https:\/\//i.test(entry.creditUrl)) issues.push("invalid public credit URL");
  return issues;
}

export async function checkPhotos(bikes, photos, directory = "public/bikes") {
  const failures = [];
  const slugs = new Set(bikes.map(b => b.slug));
  const files = await readdir(directory).catch(err => {
    if (err.code === "ENOENT") return [];
    throw err;
  });
  for (const name of files) {
    if (!/^.+\.(jpe?g|png|webp)$/i.test(name) || !slugs.has(name.slice(0,name.lastIndexOf(".")))) failures.push("Unexpected public asset " + name);
  }
  for (const slug of Object.keys(photos)) if (!slugs.has(slug)) failures.push("Unknown bike " + slug);
  const hashes = new Set();
  for (const slug of slugs) {
    const issues = reviewIssues(photos[slug]);
    const file = photos[slug]?.file ?? slug + ".webp";
    const matches = files.filter(name => name.slice(0, name.lastIndexOf(".")) === slug);
    if (matches.length > 1) issues.push("multiple images for one bike");
    if (!matches.includes(file)) issues.push("missing photograph");
    else {
      const data = await readFile(join(directory, file));
      const hash = createHash("sha256").update(data).digest("hex");
      if (photos[slug]?.sha256 !== hash) issues.push("file differs from approved image");
      if (hashes.has(hash)) issues.push("duplicate photograph");
      hashes.add(hash);
      try {
        const image = sharp(data, {failOn:"warning"});
        const info = await image.metadata();
        const extension = file.split(".").pop().toLowerCase();
        const format = extension === "jpg" ? "jpeg" : extension;
        if (info.format !== format || !["jpeg", "png", "webp"].includes(format) || info.pages > 1)
          issues.push("expected one JPEG, PNG or WebP photograph");
        await image.stats();
      } catch { issues.push("unreadable photograph"); }
    }
    if (issues.length) failures.push(slug + " — " + issues.join(", "));
  }
  return failures;
}
