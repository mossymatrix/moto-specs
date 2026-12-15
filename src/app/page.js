import { existsSync } from "node:fs";
import photos from "../data/photos.json";
import records from "../data/bikes.verified.json";
import Comparison from "../components/Comparison";

export default function Home() {
  const bikes = records.map(record => {
    const bike = { ...record };
    delete bike.verification;
    delete bike.market;
    const photo = photos[bike.slug];
    if (!photo?.approved || photo.kind !== "photograph") {
      const review = process.env.MOTO_PRIVATE_REVIEW === "1" &&
        existsSync("public/review-bikes/" + bike.slug + ".webp");
      return { ...bike, review };
    }
    return { ...bike, hasPhoto: true, credit: photo.credit ?? null, creditUrl: photo.creditUrl ?? null };
  });
  return <Comparison bikes={bikes} />;
}
