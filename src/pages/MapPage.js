import React from "react";
import { useWeather } from "../context/WeatherContext";
import WorldMap from "../components/WorldMap";
import { getWeatherInfo } from "../utils/weatherCodes";

export default function MapPage() {
  const { location, weather, selectCoordinates, loading } = useWeather();
  const current = weather?.current;
  const info = current ? getWeatherInfo(current.weather_code) : null;
  return (
    <div className="map-page">
      <div className="page-header map-header">
        <span className="eyebrow">GLOBAL EXPLORER</span>
        <h1>Explore weather anywhere.</h1>
        <p>Click any point on Earth to load weather for that location. Search results and your selected point stay synchronized with the rest of the app.</p>
      </div>
      <div className="map-layout">
        <div className="map-card"><div className="map-badge"><span /> LIVE MAP</div><WorldMap latitude={location.latitude} longitude={location.longitude} locationName={location.name} onMapClick={selectCoordinates} /></div>
        <aside className="map-info">
          <span className="eyebrow">SELECTED LOCATION</span>
          <h2>{location.name}</h2>
          <p>{[location.admin2, location.admin1, location.country].filter(Boolean).join(", ")}</p>
          <div className="coords"><div><small>LATITUDE</small><b>{Number(location.latitude).toFixed(4)}°</b></div><div><small>LONGITUDE</small><b>{Number(location.longitude).toFixed(4)}°</b></div></div>
          {current && <div className="map-current"><span className="eyebrow">NOW</span><div className="map-temp">{Math.round(current.temperature_2m)}°</div><strong>{info.label}</strong><div className="map-mini-grid"><span>Feels {Math.round(current.apparent_temperature)}°</span><span>Humidity {current.relative_humidity_2m}%</span><span>Wind {Math.round(current.wind_speed_10m)} km/h</span></div></div>}
          {loading && <p className="map-loading">Updating weather for selected point...</p>}
          <div className="map-tip"><strong>HOW TO EXPLORE</strong><p>Click another point on the map. WeatherSphere reverse-geocodes the point and updates the weather dashboard automatically.</p></div>
        </aside>
      </div>
    </div>
  );
}
