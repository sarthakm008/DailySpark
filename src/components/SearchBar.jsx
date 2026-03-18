import './SearchBar.css';

function SearchBar({ value, onChange }) {
  return (
    <div className="search-wrapper">
      <span className="search-icon" aria-hidden="true">🔍</span>
      <input
        type="text"
        className="search-input"
        placeholder="Search by author or quote text…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search liked quotes"
      />
      {value && (
        <button
          className="search-clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
          title="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default SearchBar;
