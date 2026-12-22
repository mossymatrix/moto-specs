import { notFound } from "next/navigation";
import Comparison from "../../../components/Comparison";
import { bikes, resolveGroup, pageMeta } from "../../../lib/catalog.mjs";
import { label } from "../../../lib/comparison-routes.mjs";
import { curatedSlugs, prebuiltSlugs } from "../../../lib/route-planning.mjs";

// Next's default permits request-time params with a Node server. With a
// static export only paths returned below will physically exist on Pages.
const mode = process.env.MOTO_RENDER_MODE || "static";
const curated = new Set(curatedSlugs(bikes));

export function generateStaticParams() {
  return prebuiltSlugs(bikes, mode).map(slug => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const group = resolveGroup(slug);
  if (!group) notFound();
  const names = group.map(label).join(" vs ");
  return pageMeta(slug, names + " | Moto Specs",
    "Compare " + names + " side by side, including power, torque, weight, seat height and fuel capacity.",
    mode !== "server" || curated.has(slug));
}

export default async function Matchup({ params }) {
  const group = resolveGroup((await params).slug);
  if (!group) notFound();
  return <Comparison bikes={bikes} initialIds={group.map(b => b.id)} />;
}
