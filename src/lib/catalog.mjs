import photos from "../data/demo-photos.json";
import records from "../data/bikes.verified.json";
import { comparisonSlug, pathFor } from "./comparison-routes.mjs";

export const bikes = records.map(record => {
  const bike = { ...record };
  delete bike.verification;
  delete bike.market;
  const photo = photos[bike.slug];
  return { ...bike, photoFile: photo.file, credit: "Photo · " + photo.credit, creditUrl: photo.source };
});

export function resolveGroup(slug) {
  const group = slug.split("-vs-").map(key => bikes.find(b => b.slug === key));
  return slug && group.every(Boolean) && comparisonSlug(group) === slug ? group : null;
}

// Only the designated production host should advertise indexable pages.
const origin = process.env.MOTO_SITE_ORIGIN && new URL(process.env.MOTO_SITE_ORIGIN).origin;
export function canonical(slug) {
  return origin ? origin + pathFor(slug) : undefined;
}

export function pageMeta(slug, title, description) {
  const url = canonical(slug);
  return {
    title, description,
    ...(url ? { alternates: { canonical: url }, openGraph: { title, description, url } }
      : { robots: { index: false, follow: true } }),
  };
}
