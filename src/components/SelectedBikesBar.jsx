import { bikeIdentity } from "../lib/bike-display.mjs";
// Optional concept art is confined to the private design preview.
const art = {
  "2023-yamaha-tenere-700": ["pair-a", "top"],
  "2023-ktm-790-adventure": ["pair-a", "bottom"],
  "2022-honda-africa-twin-standard-manual": ["pair-b", "top"],
  "2023-aprilia-tuareg-660": ["pair-b", "bottom"],
};

export default function SelectedBikesBar({ selectedBikes, handleBikeToggle }) {
  return <div className="cards">
    {selectedBikes.map((bike, i) => {
      const illustration = process.env.NEXT_PUBLIC_DESIGN_PREVIEW === "1" && art[bike.slug];
      return <article key={bike.id} data-slot={i}>
        <div className="art">
          {bike.hasPhoto ? <div className="photo" style={{backgroundImage: 'url("/bikes/' + bike.slug + '.webp")'}} /> :
            illustration ? <>
              <div className="illustration" style={{
                backgroundImage: "url(/" + illustration[0] + ".png)",
                backgroundPosition: "center " + illustration[1],
              }} />
              <small>AI illustration</small>
            </> : <div className="silhouette" aria-label="Illustration" role="img" />}
          {handleBikeToggle && <button aria-label={"Remove " + bike.make + " " + bike.model}
            onClick={() => handleBikeToggle(bike.id)}>×</button>}
        </div>
        <div className="caption">
          <p><i />{bike.make} · {bikeIdentity(bike)}</p>
          <h3>{bike.model}</h3>
        </div>
      </article>;
    })}
  </div>;
}
