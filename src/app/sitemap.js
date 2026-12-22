import { bikes, canonical } from "../lib/catalog.mjs";
import { discoverableSlugs } from "../lib/route-planning.mjs";

export const dynamic = "force-static";

export default function sitemap() {
  if (!canonical("")) return [];
  return ["", ...discoverableSlugs(bikes, process.env.MOTO_RENDER_MODE || "static")].map(slug => ({ url: canonical(slug) }));
}
