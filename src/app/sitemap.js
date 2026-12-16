import { bikes, canonical } from "../lib/catalog.mjs";
import { allSlugs } from "../lib/comparison-routes.mjs";

export const dynamic = "force-static";

export default function sitemap() {
  if (!canonical("")) return [];
  return ["", ...allSlugs(bikes)].map(slug => ({ url: canonical(slug) }));
}
