import { existsSync, readFileSync } from "node:fs";
import photos from "../data/photos.json";
import records from "../data/bikes.verified.json";
import Comparison from "../components/Comparison";

export default function Home() {
  const path = "public/review-bikes/frames.json";
  const frames = process.env.MOTO_PRIVATE_REVIEW === "1" && existsSync(path)
    ? JSON.parse(readFileSync(path, "utf8")) : {};
  const bikes = records.map(record => {
    const bike = { ...record };
    delete bike.verification;
    delete bike.market;
    const photo = photos[bike.slug];
    if (!photo?.approved || photo.kind !== "photograph") {
      return { ...bike, review: frames[bike.slug] ?? null };
    }
    return { ...bike, photoFile: photo.file ?? bike.slug + ".webp",
      credit: photo.credit ?? null, creditUrl: photo.creditUrl ?? null };
  });
  return <Comparison bikes={bikes} />;
}
