import { formatSpec } from "../lib/units.mjs";
import { bikeIdentity } from "../lib/bike-display.mjs";

function highlightMatch(text, searchTerm) {
  const safeSearch = (searchTerm || "").trim();

  if (!safeSearch) {
    return text;
  }

  const escapedSearch = safeSearch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${escapedSearch})`, "ig");
  const parts = String(text).split(regex);

  return parts.map((part, index) => {
    const isMatch = part.toLowerCase() === safeSearch.toLowerCase();

    return isMatch ? (
      <mark key={index} className="bg-yellow-200 px-0.5 rounded">
        {part}
      </mark>
    ) : (
      part
    );
  });
}

export default function BikeSelector({
  bikes,
  selectedBikeIds,
  handleBikeToggle,
  searchTerm,
  preset = "us",
}) {
  const trimmedSearch = (searchTerm || "").trim();

  return (
    <section className="choices" aria-label="Motorcycles">
      {bikes.length === 0 && <p role="status">No matches. Try a make, model or year.</p>}
      {bikes.map(bike => {
        const selected = selectedBikeIds.includes(bike.id);
        return <button key={bike.id} disabled={selected || selectedBikeIds.length >= 4}
          onClick={() => handleBikeToggle(bike.id)}>
          <span>{highlightMatch(bike.make + " " + bike.model, trimmedSearch)}
            <small>{bikeIdentity(bike)} · {formatSpec(bike.engine.displacement_cc, "displacement", { preset })}</small>
          </span>
          <span>{selected ? "Added" : "+ Add"}</span>
        </button>;
      })}
    </section>
  );
}
