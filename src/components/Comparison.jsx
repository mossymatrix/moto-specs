"use client";

import { useEffect, useState } from "react";
import SearchBar from "./SearchBar";
import BikeSelector from "./BikeSelector";
import ComparisonCharts from "./ComparisonCharts";
import ComparisonTable from "./ComparisonTable";
import SelectedBikesBar from "./SelectedBikesBar";
import ResultsSummary from "./ResultsSummary";
import { normalizeText, getSearchScore } from "../lib/search";

import { comparisonSlug, label, pathFor } from "../lib/comparison-routes.mjs";

export default function Comparison({ bikes, initialIds = [] }) {
  const [selectedBikeIds, setSelectedBikeIds] = useState(initialIds);
  const [browse, setBrowse] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [showAllResults, setShowAllResults] = useState(false);
  const [preset, setPreset] = useState("us");

  function handleBikeToggle(bikeId) {
    setSelectedBikeIds((prevIds) => {
      if (prevIds.includes(bikeId)) {
        return prevIds.filter((id) => id !== bikeId);
      }

      if (prevIds.length >= 4) return prevIds;

      return [...prevIds, bikeId];
    });
  }

  function closeSearch() {
    setBrowse(false);
    setSearchTerm("");
  }

  function clearSelection() {
    closeSearch();
    setSelectedBikeIds([]);
  }

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
      setShowAllResults(false);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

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

  const selectedBikes = selectedBikeIds.map(id => bikes.find(bike => bike.id === id)).filter(Boolean);

  const slug = comparisonSlug(selectedBikes);
  const title = slug ? selectedBikes.map(label).join(" vs ") : "";
  useEffect(() => {
    const path = pathFor(slug);
    if (location.pathname !== path) {
      window.history.replaceState(null, "", path);
      document.title = title ? title + " | Moto Specs" : "Moto Specs | Compare motorcycles";
      const canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) canonical.href = path;
    }
  }, [slug, title]);

  const hasSearch = browse || searchTerm.trim() !== "";
  const hasSelected = selectedBikes.length > 0;
  const example = !hasSelected && !hasSearch;
  const examples = ["2023-yamaha-tenere-700", "2023-ktm-790-adventure"]
    .map(slug => bikes.find(bike => bike.slug === slug)).filter(Boolean);
  const shown = example ? examples : selectedBikes;
  const catalog = browse
    ? [...(searchTerm.trim() ? matchingBikes : bikes)].sort((a, b) =>
        a.make.localeCompare(b.make, "en") ||
        a.model.localeCompare(b.model, "en", { numeric: true }) ||
        b.year_start - a.year_start)
    : visibleBikes;
  const search = <SearchBar browse={browse} searchTerm={searchTerm} setSearchTerm={setSearchTerm} close={closeSearch} />;
  const Heading = hasSelected ? "h1" : "h2";

  return (
    <>
      <header>
        <div className="wrap nav">
          <button className="brand" onClick={() => {clearSelection(); setSearchTerm("");}}><i />MotoSpecs</button>
          <div className="units" role="group" aria-label="Display units">
            {["us", "metric"].map(unit => (
              <button key={unit} aria-pressed={preset === unit} onClick={() => setPreset(unit)}>
                {unit === "us" ? "US" : "Metric"}
              </button>
            ))}
          </div>
        </div>
      </header>
      <main className="wrap">
        <div className={hasSelected ? "picker" : "hero"}>
          {!hasSelected && <h1>Compare motorcycles</h1>}
          <p role="status">{!hasSelected ? "Choose your first bike, then add up to three more to compare specs." :
            selectedBikes.length === 4 ? "4 of 4 bikes selected. Remove a bike to add another." :
            selectedBikes.length === 1 ? "1 of 4 bikes selected. Add a second bike to compare." :
            selectedBikes.length + " of 4 bikes selected. Add another bike or compare below."}</p>
          {selectedBikes.length < 4 && <div className="finder">
            {search}
            <button className="action" onClick={() => hasSearch ? closeSearch() : setBrowse(true)}>
              {hasSearch ? "Close" : "Browse All " + bikes.length + " Bikes"}
            </button>
          </div>}
        </div>
        {hasSearch && <div className="results">
          {searchTerm.trim() && debouncedSearchTerm !== searchTerm ? <p role="status">Searching…</p> : <>
            {browse ? <p className="mb-3 text-sm" role="status">{catalog.length} of {bikes.length} bikes · Make and model (A–Z)</p> : <ResultsSummary searchTerm={searchTerm} totalResults={matchingBikes.length}
              visibleCount={visibleBikes.length} showAllResults={showAllResults}
              setShowAllResults={setShowAllResults} />}
            <BikeSelector bikes={catalog} selectedBikeIds={selectedBikeIds}
              handleBikeToggle={id => {
                handleBikeToggle(id);
                closeSearch();
                if (window.matchMedia("(pointer:fine)").matches) requestAnimationFrame(() => document.getElementById("bike-search")?.focus({preventScroll:true}));
                window.scrollTo(0, 0);
              }} searchTerm={searchTerm} preset={preset} />
          </>}
        </div>}
        {shown.length > 0 && <div style={{ "--count": shown.length }} data-count={shown.length}>
          <div className="line matchup">
            <Heading>{example ? "Example comparison" : title || "Compare bikes"}</Heading>
            {example ? <button className="action" onClick={() => setSelectedBikeIds(examples.map(b => b.id))}>
              Use These Bikes
            </button> : <div className="actions">
              <button onClick={clearSelection}>Clear All</button>
            </div>}
          </div>
          {slug && <a className="match-link" href={pathFor(slug)}>Comparison Link</a>}
          <SelectedBikesBar selectedBikes={shown} handleBikeToggle={example ? null : handleBikeToggle} />
          {shown.length >= 2 && <ComparisonCharts selectedBikes={shown} preset={preset} />}
          <ComparisonTable selectedBikes={shown} preset={preset} />
        </div>}
        {example && <nav className="match-links" aria-label="Example comparisons">
          <h2>More comparisons</h2>
          {[
            examples,
            ["2023-kawasaki-ninja-400-non-abs", "2023-yamaha-yzf-r3"].map(key => bikes.find(b => b.slug === key)),
            ["2023-aprilia-tuareg-660", ...examples.map(b => b.slug)].map(key => bikes.find(b => b.slug === key)),
          ].map(group => group.every(Boolean) && group.length >= 2 &&
            <a className="match-link" key={comparisonSlug(group)} href={pathFor(comparisonSlug(group))}>
              {group.map(label).join(" vs ")}
            </a>)}
        </nav>}
        <footer>
          {shown.some(b => b.credit) && <details className="credits">
            <summary>Photo Credits</summary>
            {shown.map(b => b.credit && <p key={b.id}>{b.make} {b.model} · <a href={b.creditUrl} target="_blank" rel="noopener noreferrer" className="underline">{b.credit}</a></p>)}
          </details>}
          <a href="https://david-hale.dev/#work">David Hale</a> · Portfolio demo · {bikes.length} motorcycles · Specs and photos under review</footer>
      </main>
    </>
  );
}
