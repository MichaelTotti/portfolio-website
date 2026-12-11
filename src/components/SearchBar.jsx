export default function SearchBar({ query, onQueryChange, resultCount }) {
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
          placeholder="Search projects"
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
      <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {resultCount} {resultCount === 1 ? 'project' : 'projects'} found
      </span>
    </div>
  )
}
