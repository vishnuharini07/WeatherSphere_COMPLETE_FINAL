import React from "react";
import { useWeather } from "../context/WeatherContext";
import WeatherHero from "../components/WeatherHero";
import WeatherStats from "../components/WeatherStats";
import HourlyForecast from "../components/HourlyForecast";
import DailyForecast from "../components/DailyForecast";
import PlaceImage from "../components/PlaceImage";

export default function Home() {
  const { weather, location, placeImage, loading, tempUnit, windUnit, setTempUnit, setWindUnit } = useWeather();

  return (
    <div className="home-page">
      <section className="home-intro">
        <div>
          <span className="eyebrow">GLOBAL WEATHER INTELLIGENCE</span>
          <h1>Weather.<br /><span>Everywhere.</span></h1>
          <p>Live conditions, forecasts, air quality and location discovery in one focused weather experience.</p>
        </div>
        <div className="unit-controls">
          <button className={tempUnit === "C" ? "selected" : ""} onClick={() => setTempUnit("C")}>°C</button>
          <button className={tempUnit === "F" ? "selected" : ""} onClick={() => setTempUnit("F")}>°F</button>
          <button className={windUnit === "km/h" ? "selected" : ""} onClick={() => setWindUnit("km/h")}>km/h</button>
          <button className={windUnit === "mph" ? "selected" : ""} onClick={() => setWindUnit("mph")}>mph</button>
        </div>
      </section>

      <section className="home-feature-grid">
        <div className="home-weather-panel">
          <WeatherHero weather={weather} location={location} tempUnit={tempUnit} />
        </div>
        <PlaceImage image={placeImage} location={location} />
      </section>

      {loading && !weather ? (
        <div className="loading-container"><div className="loading-spinner" /><p>Loading live weather...</p></div>
      ) : null}

      <WeatherStats weather={weather} tempUnit={tempUnit} />
      <HourlyForecast weather={weather} tempUnit={tempUnit} />
      <DailyForecast weather={weather} tempUnit={tempUnit} />
    </div>
  );
}
