import { bikeIdentity } from "../lib/bike-display.mjs";

export default function SelectedBikesBar({
  selectedBikes,
  handleBikeToggle,
}) {
  if (selectedBikes.length === 0) return null;

  return (
    <div className="mb-6 p-4 border rounded-xl bg-gray-50">
      <div className="flex flex-wrap gap-2 items-center">
        <span className="font-medium mr-2">Selected:</span>

        {selectedBikes.map((bike) => (
          <div
            key={bike.id}
            className="flex items-center gap-2 px-3 py-1 bg-white border rounded-full text-sm"
          >
            <span>
              {bike.make} {bike.model} — {bikeIdentity(bike)}
            </span>

            <button
              onClick={() => handleBikeToggle(bike.id)}
              aria-label={`Remove ${bike.make} ${bike.model} ${bikeIdentity(bike)}`}
              className="text-gray-500 hover:text-black"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}