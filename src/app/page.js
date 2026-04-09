"use client";

import { useEffect, useState } from "react";
import bikes from "../data/bikes.json";
import SearchBar from "../components/SearchBar";
import BikeSelector from "../components/BikeSelector";
import ComparisonCharts from "../components/ComparisonCharts";
import ComparisonTable from "../components/ComparisonTable";
import SelectedBikesBar from "../components/SelectedBikesBar";
import ResultsSummary from "../components/ResultsSummary";
import { normalizeText, getSearchScore } from "../lib/search";

export default function Home() {
  const [selectedBikeIds, setSelectedBikeIds] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [showAllResults, setShowAllResults] = useState(false);

  function handleBikeToggle(bikeId) {
    setSelectedBikeIds((prevIds) => {
      if (prevIds.includes(bikeId)) {
        return prevIds.filter((id) => id !== bikeId);
      }

      if (prevIds.length >= 4) {
        alert("You can compare up to 4 motorcycles.");
        return prevIds;
      }

      return [...prevIds, bikeId];
    });
  }

  function clearSelection() {
    setSelectedBikeIds([]);
  }

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  useEffect(() => {
    setShowAllResults(false);
  }, [debouncedSearchTerm]);

  const normalizedSearch = normalizeText(debouncedSearchTerm);

  const matchingBikes =
    normalizedSearch === ""
      ? []
      : bikes
          .map((bike) => ({
            bike,
            score: getSearchScore(bike, normalizedSearch),
          }))
          .filter((item) => item.score > 0)
          .sort((a, b) => {
            if (b.score !== a.score) return b.score - a.score;

            const nameA = `${a.bike.make} ${a.bike.model}`;
            const nameB = `${b.bike.make} ${b.bike.model}`;
            return nameA.localeCompare(nameB);
          })
          .map((item) => item.bike);

  const visibleBikes = showAllResults
    ? matchingBikes
    : matchingBikes.slice(0, 8);

  const selectedBikes = bikes.filter((bike) =>
    selectedBikeIds.includes(bike.id)
  );

  const hasSearch = searchTerm.trim() !== "";
  const hasSelected = selectedBikes.length > 0;

  return (
    <main className="p-8 max-w-7xl mx-auto">
      <div className="flex flex-col gap-4 mb-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Motorcycle Compare</h1>
          <p className="text-gray-600">
            Search motorcycles, compare specs, and view visual charts side by
            side.
          </p>
        </div>

        {hasSelected && (
          <button
            onClick={clearSelection}
            className="border rounded-lg px-4 py-2 text-sm font-medium hover:bg-gray-100 transition"
          >
            Clear Selection
          </button>
        )}
      </div>

      {hasSelected && (
        <SelectedBikesBar
          selectedBikes={selectedBikes}
          handleBikeToggle={handleBikeToggle}
        />
      )}

      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {hasSearch && (
        <>
          <ResultsSummary
            searchTerm={searchTerm}
            totalResults={matchingBikes.length}
            visibleCount={visibleBikes.length}
            showAllResults={showAllResults}
            setShowAllResults={setShowAllResults}
          />

          <BikeSelector
            bikes={visibleBikes}
            selectedBikeIds={selectedBikeIds}
            handleBikeToggle={handleBikeToggle}
            searchTerm={searchTerm}
          />
        </>
      )}

      {hasSelected && <ComparisonTable selectedBikes={selectedBikes} />}

      {hasSelected && <ComparisonCharts selectedBikes={selectedBikes} />}
    </main>
  );
}