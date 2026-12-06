export default function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <section className="mb-6">
      <label htmlFor="bike-search" className="block text-sm font-medium mb-2">
        Search Bikes
      </label>

      <input
        id="bike-search"
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search by make or model"
        className="w-full border rounded-xl px-4 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      />
    </section>
  );
}