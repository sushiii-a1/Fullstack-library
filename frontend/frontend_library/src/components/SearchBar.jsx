import { useState, useEffect } from 'react';
import { useDebounce } from '../hooks/useDebounce';

const SEARCH_TYPES = ['title', 'author', 'genre'];

/**
 * Search bar with type selector and 300ms debounce.
 */
function SearchBar({ onSearch, onClear }) {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('title');
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (debouncedQuery.trim()) {
      onSearch(debouncedQuery.trim(), type);
    } else {
      onClear();
    }
  }, [debouncedQuery, type]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleClear = () => {
    setQuery('');
    onClear();
  };

  return (
    <div className="flex flex-col sm:flex-row gap-2">
      {/* Type selector */}
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        aria-label="Search by"
        className="border border-amber-300 rounded-lg px-3 py-2 text-sm bg-amber-50 text-stone-700 focus:outline-none focus:ring-2 focus:ring-amber-500 capitalize"
      >
        {SEARCH_TYPES.map((t) => (
          <option key={t} value={t} className="capitalize">
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </option>
        ))}
      </select>

      {/* Query input */}
      <div className="relative flex-1">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search by ${type}…`}
          aria-label={`Search books by ${type}`}
          className="w-full border border-amber-300 rounded-lg pl-10 pr-10 py-2 text-sm bg-amber-50 text-stone-700 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
        {/* Search icon */}
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400"
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
        </svg>
        {/* Clear button */}
        {query && (
          <button
            onClick={handleClear}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 transition-colors"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchBar;
