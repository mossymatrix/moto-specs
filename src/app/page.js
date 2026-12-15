import photos from "../data/photos.json";
import records from "../data/bikes.verified.json";
import Comparison from "../components/Comparison";

export default function Home() {
  const bikes = records.map(record => {
    const bike = { ...record };
    delete bike.verification;
    delete bike.market;
    return { ...bike, hasPhoto: Boolean(photos[bike.slug]?.approved) };
  });
  return <Comparison bikes={bikes} />;
}
