import Image from "next/image";
import { bikeIdentity } from "../lib/bike-display.mjs";

function BikePhoto({ bike }) {
  if (bike.photoFile) return <Image src={"/bikes/" + bike.photoFile} fill unoptimized
    style={{ objectFit: "contain" }} alt="" />;
  if (!bike.review) return <span className="pending">Photo pending</span>;

  const { file, width, height, crop } = bike.review;
  const [left, top, right, bottom] = crop;
  const ratio = width * (right - left) / (height * (bottom - top));
  return <div className="photo-frame" style={{ "--ratio": ratio }}>
    <Image src={"/review-bikes/" + file} width={width} height={height} unoptimized
      alt="" loading="eager" style={{ width: 10000 / (right - left) + "%",
        transform: "translate(-" + left + "%, -" + top + "%)" }} />
  </div>;
}

export default function SelectedBikesBar({ selectedBikes, handleBikeToggle }) {
  return <div className="cards">
    {selectedBikes.map((bike, i) => (
      <article key={bike.id} data-slot={i}>
        <div className="art">
          <BikePhoto bike={bike} />
          {handleBikeToggle && <button aria-label={"Remove " + bike.make + " " + bike.model}
            onClick={() => handleBikeToggle(bike.id)}>×</button>}
        </div>
        <div className="caption">
          <p><i />{bike.make} · {bikeIdentity(bike)}</p>
          <h3>{bike.model}</h3>
          {bike.credit && <small>{bike.creditUrl ?
            <a href={bike.creditUrl} className="underline">{bike.credit}</a> : bike.credit}</small>}
        </div>
      </article>
    ))}
  </div>;
}
