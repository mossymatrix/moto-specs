import photos from "../data/demo-photos.json";
import records from "../data/bikes.verified.json";
import Comparison from "../components/Comparison";

export default function Home() {
  const bikes = records.map(record => {
    const bike = { ...record };
    delete bike.verification;
    delete bike.market;
    const photo = photos[bike.slug];
    return { ...bike, photoFile: photo.file, credit: "Photo · " + photo.credit, creditUrl: photo.source };
  });
  return <Comparison bikes={bikes} />;
}
