export default function SearchBar({ query, onQueryChange, projectCount }) {
  return (
    <div className="project-toolbar">
      <label className="search-field">
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
          <circle cx="8.8" cy="8.8" r="5.8" />
          <path d="m13 13 4 4" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search the index"
          aria-label="Search projects"
        />
        {query && (
          <button
            className="clear-search"
            type="button"
            onClick={() => onQueryChange('')}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </label>
      <p className="result-count">
        {String(projectCount).padStart(2, '0')} entries
      </p>
    </div>
  )
}
