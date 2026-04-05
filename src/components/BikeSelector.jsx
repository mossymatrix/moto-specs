export default function BikeSelector({
  bikes,
  selectedBikeIds,
  handleBikeToggle,
}) {
  return (
    <section className="mb-10">
      <h2 className="text-xl font-semibold mb-4">Select Bikes</h2>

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
                  onChange={() => handleBikeToggle(bike.id)}
                  className="mt-1"
                />

                <div>
                  <h3 className="font-semibold">
                    {bike.make} {bike.model}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {bike.year} • {bike.category}
                  </p>
                  <p className="text-sm text-gray-600">
                    {bike.engine_cc}cc • {bike.horsepower} hp
                  </p>
                </div>
              </div>
            </label>
          );
        })}
      </div>
    </section>
  );
}