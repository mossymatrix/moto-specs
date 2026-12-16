import Comparison from "../components/Comparison";
import { bikes, pageMeta } from "../lib/catalog.mjs";

export const metadata = pageMeta("", "Moto Specs | Compare motorcycles",
  "Compare up to four motorcycles by power, weight, dimensions and equipment in US or metric units.");

export default function Home() {
  return <Comparison bikes={bikes} />;
}
