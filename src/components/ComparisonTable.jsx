export default function ComparisonTable({ selectedBikes }) {
  const maxHorsepower =
    selectedBikes.length > 0
      ? Math.max(...selectedBikes.map((bike) => bike.horsepower))
      : null;

  const maxTorque =
    selectedBikes.length > 0
      ? Math.max(...selectedBikes.map((bike) => bike.torque))
      : null;

  const minWeightWet =
    selectedBikes.length > 0
      ? Math.min(...selectedBikes.map((bike) => bike.weight_wet))
      : null;

  const minSeatHeight =
    selectedBikes.length > 0
      ? Math.min(...selectedBikes.map((bike) => bike.seat_height))
      : null;

  const maxPowerToWeight =
    selectedBikes.length > 0
      ? Math.max(
          ...selectedBikes.map((bike) => bike.horsepower / bike.weight_wet)
        )
      : null;

  function getHighlightClass(isWinner) {
    return isWinner ? "bg-green-100 font-semibold" : "";
  }

  return (
    <section className="mb-10">
      <h2 className="text-xl font-semibold mb-4">Comparison</h2>

      {selectedBikes.length === 0 ? (
        <p className="text-gray-600">
          No bikes selected yet. Choose up to 4 above.
        </p>
      ) : (
        <div className="overflow-x-auto border rounded-xl">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left p-3 border-b">Spec</th>
                {selectedBikes.map((bike) => (
                  <th
                    key={bike.id}
                    className="text-left p-3 border-b min-w-[180px]"
                  >
                    <div className="font-semibold">
                      {bike.make} {bike.model}
                    </div>
                    <div className="text-gray-500 font-normal">
                      {bike.year} • {bike.category}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              <tr>
                <td className="p-3 border-b font-medium">Engine</td>
                {selectedBikes.map((bike) => (
                  <td key={bike.id} className="p-3 border-b">
                    {bike.engine_cc}cc
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 border-b font-medium">Horsepower</td>
                {selectedBikes.map((bike) => (
                  <td
                    key={bike.id}
                    className={`p-3 border-b ${getHighlightClass(
                      bike.horsepower === maxHorsepower
                    )}`}
                  >
                    {bike.horsepower} hp
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 border-b font-medium">Torque</td>
                {selectedBikes.map((bike) => (
                  <td
                    key={bike.id}
                    className={`p-3 border-b ${getHighlightClass(
                      bike.torque === maxTorque
                    )}`}
                  >
                    {bike.torque} lb-ft
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 border-b font-medium">Power / Weight</td>
                {selectedBikes.map((bike) => {
                  const powerToWeight = bike.horsepower / bike.weight_wet;

                  return (
                    <td
                      key={bike.id}
                      className={`p-3 border-b ${getHighlightClass(
                        powerToWeight === maxPowerToWeight
                      )}`}
                    >
                      {powerToWeight.toFixed(3)}
                    </td>
                  );
                })}
              </tr>

              <tr>
                <td className="p-3 border-b font-medium">Gears</td>
                {selectedBikes.map((bike) => (
                  <td key={bike.id} className="p-3 border-b">
                    {bike.gears}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 border-b font-medium">Drive</td>
                {selectedBikes.map((bike) => (
                  <td key={bike.id} className="p-3 border-b">
                    {bike.drive}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 border-b font-medium">Seat Height</td>
                {selectedBikes.map((bike) => (
                  <td
                    key={bike.id}
                    className={`p-3 border-b ${getHighlightClass(
                      bike.seat_height === minSeatHeight
                    )}`}
                  >
                    {bike.seat_height} in
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 border-b font-medium">Wet Weight</td>
                {selectedBikes.map((bike) => (
                  <td
                    key={bike.id}
                    className={`p-3 border-b ${getHighlightClass(
                      bike.weight_wet === minWeightWet
                    )}`}
                  >
                    {bike.weight_wet} lbs
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 border-b font-medium">Fuel Capacity</td>
                {selectedBikes.map((bike) => (
                  <td key={bike.id} className="p-3 border-b">
                    {bike.fuel_capacity} gal
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-3 font-medium">Cooling</td>
                {selectedBikes.map((bike) => (
                  <td key={bike.id} className="p-3">
                    {bike.cooling}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}