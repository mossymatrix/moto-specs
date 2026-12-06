import { formatSpec } from "../lib/units.mjs";
import { bikeIdentity, categoryLabel } from "../lib/bike-display.mjs";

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
    <section className="mb-10">
      <h2 className="text-xl font-semibold mb-4">Select Bikes</h2>
      {selectedBikeIds.length >= 4 && <p role="status" className="mb-3 text-sm">Four-bike limit reached. Remove a bike to add another.</p>}

      {trimmedSearch === "" ? (
        <p className="text-gray-600">
          Start typing in search to find motorcycles.
        </p>
      ) : bikes.length === 0 ? (
        <p className="text-gray-600">No bikes match your search.</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {bikes.map((bike) => {
            const isSelected = selectedBikeIds.includes(bike.id);

            return (
              <label
                key={bike.id}
                className={`border rounded-xl p-4 cursor-pointer transition ${
                  isSelected ? "border-black bg-gray-100" : "border-gray-300"
                }`}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    disabled={!isSelected && selectedBikeIds.length >= 4}
                    onChange={() => handleBikeToggle(bike.id)}
                    className="mt-1"
                  />

                  <div>
                    <h3 className="font-semibold">
                      {highlightMatch(bike.make, trimmedSearch)}{" "}
                      {highlightMatch(bike.model, trimmedSearch)}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {bikeIdentity(bike)} • {categoryLabel(bike.category)}
                    </p>
                    <p className="text-sm text-gray-600">
                      {formatSpec(bike.engine.displacement_cc, "displacement", { preset })} • {formatSpec(bike.performance.power_kw, "power", { preset })}
                    </p>
                  </div>
                </div>
              </label>
            );
          })}
        </div>
      )}
    </section>
  );
}