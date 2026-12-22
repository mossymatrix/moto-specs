import photos from "../data/demo-photos.json";
import records from "../data/bikes.verified.json";
import { createGroupResolver, pathFor } from "./comparison-routes.mjs";

export const bikes = records.map(record => {
  const bike = { ...record };
  delete bike.verification;
  delete bike.market;
  const photo = photos[bike.slug];
  return { ...bike, photoFile: photo.file, credit: "Photo · " + photo.credit, creditUrl: photo.source };
});

export const resolveGroup = createGroupResolver(bikes);

// Only the designated production host should advertise indexable pages.
const origin = process.env.MOTO_SITE_ORIGIN && new URL(process.env.MOTO_SITE_ORIGIN).origin;
export function canonical(slug) {
  return origin ? origin + pathFor(slug) : undefined;
}

export function pageMeta(slug, title, description, indexable = true) {
  const url = canonical(slug);
  return {
    title, description,
    ...(url ? { alternates: { canonical: url }, openGraph: { title, description, url } } : {}),
    ...(!url || !indexable ? { robots: { index: false, follow: true } } : {}),
  };
}
