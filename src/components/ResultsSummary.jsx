export default function ResultsSummary({
  searchTerm,
  totalResults,
  visibleCount,
  showAllResults,
  setShowAllResults,
}) {
  const trimmedSearch = (searchTerm || "").trim();

  if (trimmedSearch === "" || totalResults === 0) {
    return null;
  }

  const hasMoreResults = totalResults > 8;

  return (
    <section className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-gray-600">
        Showing {visibleCount} of {totalResults} result
        {totalResults === 1 ? "" : "s"}
      </p>

      {hasMoreResults && (
        <button
          onClick={() => setShowAllResults(!showAllResults)}
          className="w-fit border rounded-lg px-3 py-2 text-sm font-medium hover:bg-gray-100 transition"
        >
          {showAllResults ? "Show Less" : "Show All"}
        </button>
      )}
    </section>
  );
}
