import Image from "next/image";
import { bikeIdentity } from "../lib/bike-display.mjs";

export default function SelectedBikesBar({ selectedBikes, handleBikeToggle }) {
  return <div className="cards">
    {selectedBikes.map((bike, i) => (
      <article key={bike.id} data-slot={i}>
        <div className="art">
          {bike.hasPhoto || bike.review ? (
            <Image src={(bike.review ? "/review-bikes/" : "/bikes/") + bike.slug + ".webp"} width={1200} height={700}
              className="photo" unoptimized alt="" loading="eager" />
          ) : <span className="pending">Photo pending</span>}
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
