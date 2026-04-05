"use client";

import { useState } from "react";
import bikes from "../data/bikes.json";
import BikeSelector from "../components/BikeSelector";
import ComparisonCharts from "../components/ComparisonCharts";
import ComparisonTable from "../components/ComparisonTable";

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

  function clearSelection() {
    setSelectedBikeIds([]);
  }

  const selectedBikes = bikes.filter((bike) =>
    selectedBikeIds.includes(bike.id)
  );

  return (
    <main className="p-8 max-w-7xl mx-auto">
      <div className="flex flex-col gap-4 mb-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Motorcycle Compare</h1>
          <p className="text-gray-600">
            Select up to 4 motorcycles to compare side by side.
          </p>
        </div>

        {selectedBikeIds.length > 0 && (
          <button
            onClick={clearSelection}
            className="border rounded-lg px-4 py-2 text-sm font-medium hover:bg-gray-100 transition"
          >
            Clear Selection
          </button>
        )}
      </div>

      <BikeSelector
        bikes={bikes}
        selectedBikeIds={selectedBikeIds}
        handleBikeToggle={handleBikeToggle}
      />

      <ComparisonTable selectedBikes={selectedBikes} />

      <ComparisonCharts selectedBikes={selectedBikes} />
    </main>
  );
}