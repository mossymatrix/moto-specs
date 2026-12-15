import Image from "next/image";
import { bikeIdentity } from "../lib/bike-display.mjs";

function BikePhoto({ bike }) {
  const src = bike.photoFile ? "/bikes/" + bike.photoFile :
    bike.review ? "/review-bikes/" + bike.review.file : null;
  if (!src) return <span className="pending">Photo pending</span>;

  return <div className="photo-frame">
    <Image src={src} fill unoptimized alt="" loading="eager" style={{ objectFit: "contain" }} />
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
