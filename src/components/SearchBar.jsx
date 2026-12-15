export default function SearchBar({ searchTerm, setSearchTerm }) {
  return <div className="search">
    <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/>
    </svg>
    <input id="bike-search" type="search" aria-label="Search motorcycles" placeholder="Try “Honda Africa Twin”"
      value={searchTerm} onChange={event => setSearchTerm(event.target.value)}
      onKeyDown={event => { if (event.key === "Escape") setSearchTerm(""); }} />
    {searchTerm && <button aria-label="Clear search" onClick={() => setSearchTerm("")}>×</button>}
  </div>;
}
