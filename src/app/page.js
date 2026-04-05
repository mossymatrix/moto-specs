"use client";

import { useState } from "react";
import bikes from "../data/bikes.json";

console.log(bikes);

export default function Home() {
  const [selectedBikeIds, setSelectedBikeIds] = useState([]);

  function handleBikeToggle(bikeId) {
    if (selectedBikeIds.includes(bikeId)) {
      setSelectedBikeIds(selectedBikeIds.filter((id) => id !== bikeId));
      return;
    }

    if (selectedBikeIds.length >= 4) {
      alert("You can compare up to 4 motorcycles.");
      return;
    }

    setSelectedBikeIds([...selectedBikeIds, bikeId]);
  }

  const selectedBikes = bikes.filter((bike) =>
    selectedBikeIds.includes(bike.id)
  );

  return (
    <main className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Motorcycle Compare</h1>
      <p className="text-gray-600 mb-8">
        Select up to 4 motorcycles to compare side by side.
      </p>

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

      <section>
        <h2 className="text-xl font-semibold mb-4">Comparison</h2>

        {selectedBikes.length === 0 ? (
          <p className="text-gray-600">
            No bikes selected yet. Choose up to 4 above.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {selectedBikes.map((bike) => (
              <div key={bike.id} className="border rounded-xl p-5 shadow-sm">
                <h3 className="text-xl font-bold mb-1">
                  {bike.make} {bike.model}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {bike.year} • {bike.category}
                </p>

                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-semibold">Engine:</span>{" "}
                    {bike.engine_cc}cc
                  </p>
                  <p>
                    <span className="font-semibold">Horsepower:</span>{" "}
                    {bike.horsepower} hp
                  </p>
                  <p>
                    <span className="font-semibold">Torque:</span> {bike.torque} lb-ft
                  </p>
                  <p>
                    <span className="font-semibold">Gears:</span> {bike.gears}
                  </p>
                  <p>
                    <span className="font-semibold">Drive:</span> {bike.drive}
                  </p>
                  <p>
                    <span className="font-semibold">Seat Height:</span>{" "}
                    {bike.seat_height} in
                  </p>
                  <p>
                    <span className="font-semibold">Wet Weight:</span>{" "}
                    {bike.weight_wet} lbs
                  </p>
                  <p>
                    <span className="font-semibold">Fuel Capacity:</span>{" "}
                    {bike.fuel_capacity} gal
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}