import { useState } from "react";
import { useWeather } from "../context/WeatherContext";

function SearchBar() {
  const {
    searchLocations,
    searchResults,
    selectPlace,
    history,
    useMyLocation,
    searchLoading
  } = useWeather();

  const [query, setQuery] = useState("");
  const [showResults, setShowResults] = useState(false);

  const handleChange = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.trim().length >= 2) {
      setShowResults(true);
      await searchLocations(value);
    } else {
      setShowResults(false);
    }
  };

  const handleSelect = async (place) => {
    setQuery(place.name);
    setShowResults(false);
    await selectPlace(place);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!query.trim()) return;

    await searchLocations(query);
    setShowResults(true);
  };

  return (
    <div className="search-wrapper">
      <form className="search-bar" onSubmit={handleSubmit}>
        <span className="search-icon">⌕</span>

        <input
          type="text"
          value={query}
          onChange={handleChange}
          onFocus={() => {
            if (query.trim().length >= 2) {
              setShowResults(true);
            }
          }}
          placeholder="Search city, state, country or village..."
        />

        {searchLoading && (
          <span className="search-loading">...</span>
        )}

        <button type="submit">
          Search
        </button>

        <button
          type="button"
          className="location-button"
          onClick={useMyLocation}
        >
          Use my location
        </button>
      </form>

      {showResults && searchResults.length > 0 && (
        <div className="search-results">
          {searchResults.map((place) => (
            <button
              key={`${place.id}-${place.latitude}-${place.longitude}`}
              className="search-result"
              onClick={() => handleSelect(place)}
            >
              <strong>{place.name}</strong>

              <span>
                {[
                  place.admin1,
                  place.admin2,
                  place.country
                ]
                  .filter(Boolean)
                  .join(", ")}
              </span>
            </button>
          ))}
        </div>
      )}

      {!query && history.length > 0 && showResults && (
        <div className="search-results">
          <div className="search-history-title">
            Recent searches
          </div>

          {history.slice(0, 5).map((place) => (
            <button
              key={`${place.latitude}-${place.longitude}`}
              className="search-result"
              onClick={() => handleSelect(place)}
            >
              <strong>{place.name}</strong>

              <span>
                {[
                  place.admin1,
                  place.country
                ]
                  .filter(Boolean)
                  .join(", ")}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchBar;