import { useState, useEffect, useRef } from "react";

export default function SearchBar({ movies, onSearch, visible }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (visible) {
      inputRef.current?.focus();
    }
  }, [visible]);

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value);
  };

  return (
    <div
      className={`w-full bg-gray-900/90 backdrop-blur-md px-4 sm:px-8 transition-all duration-500 overflow-hidden ${
        visible ? "max-h-96 py-4" : "max-h-0 py-0"
      }`}
    >
      <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-4">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleChange}
          placeholder="Search for movies, series, or originals..."
          className="w-full sm:flex-1 px-4 py-2 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />

        {query && (
          <button
            onClick={() => {
              setQuery("");
              onSearch("");
            }}
            className="px-4 py-2 bg-blue-500 rounded-lg hover:bg-blue-600 transition text-white font-semibold"
          >
            Clear
          </button>
        )}
      </div>

      {query && (
        <div className="mt-4 max-h-64 overflow-y-auto bg-gray-800 rounded-lg p-2">
          {movies.length ? (
            movies.map((movie) => (
              <div
                key={movie.title}
                className="p-2 hover:bg-gray-700 rounded cursor-pointer"
              >
                {movie.title}
              </div>
            ))
          ) : (
            <div className="p-2 text-gray-400">No results found</div>
          )}
        </div>
      )}
    </div>
  );
}
