import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState
} from "react";

import {
  getLiveWeather,
  getAirQuality,
  searchLocations,
  reverseGeocode
} from "../utils/weatherApi";

import { getPlaceImage } from "../utils/imageApi";

const WeatherContext = createContext(null);

const DEFAULT_LOCATION = {
  name: "Chennai",
  latitude: 13.0827,
  longitude: 80.2707,
  country: "India",
  admin1: "Tamil Nadu"
};

export function WeatherProvider({ children }) {
  const [location, setLocation] = useState(() => {
    const saved = localStorage.getItem("weatherLocation");

    return saved
      ? JSON.parse(saved)
      : DEFAULT_LOCATION;
  });

  const [weather, setWeather] = useState(null);
  const [airQuality, setAirQuality] = useState(null);
  const [placeImage, setPlaceImage] = useState(null);

  const [loading, setLoading] = useState(true);
  const [airLoading, setAirLoading] = useState(true);
  const [imageLoading, setImageLoading] = useState(true);

  const [error, setError] = useState("");

  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);

  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem("weatherHistory");

    return saved
      ? JSON.parse(saved)
      : [];
  });

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("weatherFavorites");

    return saved
      ? JSON.parse(saved)
      : [];
  });

  const [tempUnit, setTempUnit] = useState(() => {
    return localStorage.getItem("tempUnit") || "C";
  });

  const [windUnit, setWindUnit] = useState(() => {
    return localStorage.getItem("windUnit") || "km/h";
  });

  /* --------------------------------
     SAVE LOCATION
  -------------------------------- */

  useEffect(() => {
    localStorage.setItem(
      "weatherLocation",
      JSON.stringify(location)
    );
  }, [location]);

  /* --------------------------------
     SAVE HISTORY
  -------------------------------- */

  useEffect(() => {
    localStorage.setItem(
      "weatherHistory",
      JSON.stringify(history)
    );
  }, [history]);

  /* --------------------------------
     SAVE FAVORITES
  -------------------------------- */

  useEffect(() => {
    localStorage.setItem(
      "weatherFavorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  /* --------------------------------
     SAVE UNITS
  -------------------------------- */

  useEffect(() => {
    localStorage.setItem("tempUnit", tempUnit);
    localStorage.setItem("windUnit", windUnit);
  }, [tempUnit, windUnit]);

  /* --------------------------------
     LOAD WEATHER
  -------------------------------- */

  const loadWeather = useCallback(async () => {
    if (!location) return;

    setLoading(true);
    setAirLoading(true);
    setImageLoading(true);
    setError("");

    try {
      const weatherData = await getLiveWeather(
        location.latitude,
        location.longitude,
        tempUnit,
        windUnit
      );

      setWeather(weatherData);
    } catch (err) {
      console.error("Weather error:", err);

      setWeather(null);

      setError(
        "Unable to load live weather data. Please check your internet connection and try again."
      );
    } finally {
      setLoading(false);
    }

    try {
      const airData = await getAirQuality(
        location.latitude,
        location.longitude
      );

      setAirQuality(airData);
    } catch (err) {
      console.error("Air quality error:", err);
      setAirQuality(null);
    } finally {
      setAirLoading(false);
    }

    try {
      const image = await getPlaceImage(location);

      setPlaceImage(image);
    } catch (err) {
      console.error("Image error:", err);
      setPlaceImage(null);
    } finally {
      setImageLoading(false);
    }
  }, [
    location,
    tempUnit,
    windUnit
  ]);

  /* --------------------------------
     INITIAL + AUTO REFRESH
     Every 5 minutes
  -------------------------------- */

  useEffect(() => {
    loadWeather();

    const interval = setInterval(() => {
      loadWeather();
    }, 5 * 60 * 1000);

    return () => {
      clearInterval(interval);
    };
  }, [loadWeather]);

  /* --------------------------------
     SEARCH
  -------------------------------- */

  const searchPlaces = async (query) => {
    if (!query || query.trim().length < 2) {
      setSearchResults([]);
      return;
    }

    setSearchLoading(true);

    try {
      const results = await searchLocations(
        query.trim()
      );

      setSearchResults(results);
    } catch (err) {
      console.error("Search error:", err);
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  };

  /* --------------------------------
     SELECT PLACE
  -------------------------------- */

  const selectPlace = async (place) => {
    const newLocation = {
      name: place.name,
      latitude: Number(place.latitude),
      longitude: Number(place.longitude),
      country: place.country || "",
      admin1: place.admin1 || "",
      admin2: place.admin2 || ""
    };

    setLocation(newLocation);
    setSearchResults([]);

    setHistory((previous) => {
      const filtered = previous.filter(
        (item) =>
          !(
            Number(item.latitude) ===
              Number(newLocation.latitude) &&
            Number(item.longitude) ===
              Number(newLocation.longitude)
          )
      );

      return [
        newLocation,
        ...filtered
      ].slice(0, 8);
    });
  };

  /* --------------------------------
     MAP CLICK
  -------------------------------- */

  const selectCoordinates = async (
    latitude,
    longitude
  ) => {
    setLoading(true);
    setError("");

    try {
      const result = await reverseGeocode(
        latitude,
        longitude
      );

      const newLocation = {
        name:
          result.name ||
          "Selected Location",

        latitude,
        longitude,

        country:
          result.country || "",

        admin1:
          result.admin1 || "",

        admin2:
          result.admin2 || ""
      };

      setLocation(newLocation);

      setHistory((previous) => {
        const filtered = previous.filter(
          (item) =>
            !(
              Number(item.latitude) ===
                Number(latitude) &&
              Number(item.longitude) ===
                Number(longitude)
            )
        );

        return [
          newLocation,
          ...filtered
        ].slice(0, 8);
      });
    } catch (err) {
      console.error("Map location error:", err);

      setLocation({
        name: "Selected Location",
        latitude,
        longitude,
        country: "",
        admin1: ""
      });
    }
  };

  /* --------------------------------
     BROWSER LOCATION
  -------------------------------- */

  const useMyLocation = () => {
    if (!navigator.geolocation) {
      setError(
        "Geolocation is not supported by this browser."
      );

      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const {
          latitude,
          longitude
        } = position.coords;

        await selectCoordinates(
          latitude,
          longitude
        );
      },

      () => {
        setLoading(false);

        setError(
          "Unable to access your location. Please allow location permission."
        );
      }
    );
  };

  /* --------------------------------
     FAVORITES
  -------------------------------- */

  const isFavorite = favorites.some(
    (item) =>
      Number(item.latitude) ===
        Number(location.latitude) &&
      Number(item.longitude) ===
        Number(location.longitude)
  );

  const toggleFavorite = () => {
    if (isFavorite) {
      setFavorites((previous) =>
        previous.filter(
          (item) =>
            !(
              Number(item.latitude) ===
                Number(location.latitude) &&
              Number(item.longitude) ===
                Number(location.longitude)
            )
        )
      );
    } else {
      setFavorites((previous) => [
        location,
        ...previous
      ]);
    }
  };

  /* --------------------------------
     UNIT TOGGLES
  -------------------------------- */

  const toggleTemperatureUnit = () => {
    setTempUnit((previous) =>
      previous === "C" ? "F" : "C"
    );
  };

  const toggleWindUnit = () => {
    setWindUnit((previous) =>
      previous === "km/h"
        ? "mph"
        : "km/h"
    );
  };

  const value = {
    location,

    weather,
    airQuality,
    placeImage,

    loading,
    airLoading,
    imageLoading,

    error,

    searchResults,
    searchLoading,

    history,
    favorites,

    tempUnit,
    windUnit,

    searchLocations: searchPlaces,
    selectPlace,

    selectCoordinates,

    useMyLocation,

    loadWeather,

    isFavorite,
    toggleFavorite,

    toggleTemperatureUnit,
    toggleWindUnit,

    setTempUnit,
    setWindUnit,

    // Compatibility aliases used by the Home page
    temperatureUnit: tempUnit === "C" ? "celsius" : "fahrenheit",
    setTemperatureUnit: (unit) => setTempUnit(unit === "fahrenheit" ? "F" : "C"),
    setWindSpeedUnit: (unit) => setWindUnit(unit === "mph" ? "mph" : "km/h")
  };

  return (
    <WeatherContext.Provider value={value}>
      {children}
    </WeatherContext.Provider>
  );
}

export function useWeather() {
  const context = useContext(
    WeatherContext
  );

  if (!context) {
    throw new Error(
      "useWeather must be used inside WeatherProvider"
    );
  }

  return context;
}