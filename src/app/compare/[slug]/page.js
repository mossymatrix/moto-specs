import { notFound } from "next/navigation";
import Comparison from "../../../components/Comparison";
import { bikes, resolveGroup, pageMeta } from "../../../lib/catalog.mjs";
import { allSlugs, label } from "../../../lib/comparison-routes.mjs";

export const dynamicParams = false;

export function generateStaticParams() {
  return allSlugs(bikes).map(slug => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const group = resolveGroup(slug);
  if (!group) notFound();
  const names = group.map(label).join(" vs ");
  return pageMeta(slug, names + " | Moto Specs",
    "Compare " + names + " side by side, including power, torque, weight, seat height and fuel capacity.");
}

export default async function Matchup({ params }) {
  const group = resolveGroup((await params).slug);
  if (!group) notFound();
  return <Comparison bikes={bikes} initialIds={group.map(b => b.id)} />;
}
