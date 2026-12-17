import Image from "next/image";
import { bikeIdentity } from "../lib/bike-display.mjs";

function BikePhoto({ bike }) {
  const src = (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/bikes/" + bike.photoFile;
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
          {handleBikeToggle ? <h2>{bike.model}</h2> : <h3>{bike.model}</h3>}
        </div>
      </article>
    ))}
  </div>;
}
