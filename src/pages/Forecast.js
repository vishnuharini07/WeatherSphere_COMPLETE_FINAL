import React from "react";
import { useWeather } from "../context/WeatherContext";
import HourlyForecast from "../components/HourlyForecast";
import DailyForecast from "../components/DailyForecast";
import { getWeatherInfo } from "../utils/weatherCodes";

function formatDate(value, options) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("en-IN", options).format(new Date(value));
}

export default function Forecast() {
  const { location, weather, tempUnit, windUnit } = useWeather();
  const current = weather?.current;
  const daily = weather?.daily;

  if (!weather || !current || !daily) {
    return <div className="forecast-page"><div className="page-header"><span className="eyebrow">FORECAST CENTER</span><h1>{location?.name || "Forecast"}</h1><p>Live forecast information is loading.</p></div><div className="empty-card">Forecast data is unavailable right now. Try refreshing the location.</div></div>;
  }

  const info = getWeatherInfo(current.weather_code);
  const todayRain = daily.precipitation_probability_max?.[0] ?? 0;
  const todayHigh = Math.round(daily.temperature_2m_max?.[0] ?? current.temperature_2m);
  const todayLow = Math.round(daily.temperature_2m_min?.[0] ?? current.temperature_2m);
  const todayPrecip = daily.precipitation_sum?.[0] ?? 0;
  const todayUV = daily.uv_index_max?.[0] ?? 0;
  const todayWind = daily.wind_speed_10m_max?.[0] ?? 0;

  return (
    <div className="forecast-page">
      <section className="forecast-overview">
        <div>
          <span className="eyebrow">FORECAST CENTER · LIVE</span>
          <h1>{location.name}</h1>
          <p>{[location.admin1, location.country].filter(Boolean).join(", ")} · {weather.timezone || "Local time"}</p>
        </div>
        <div className="forecast-current-mini">
          <div><span>NOW</span><strong>{Math.round(current.temperature_2m)}°{tempUnit}</strong></div>
          <div><b>{info.label}</b><small>Feels like {Math.round(current.apparent_temperature)}°{tempUnit}</small></div>
        </div>
      </section>

      <section className="forecast-today-grid">
        <div className="forecast-today-main">
          <div className="forecast-section-label">TODAY · {formatDate(daily.time[0], { weekday: "long", day: "numeric", month: "short" })}</div>
          <div className="forecast-today-temperature"><strong>{todayHigh}°</strong><span>/ {todayLow}°</span></div>
          <div className="forecast-today-condition"><b>{info.label}</b><span>{info.description}</span></div>
          <div className="forecast-today-meta"><span>Rain chance <b>{todayRain}%</b></span><span>Precipitation <b>{Number(todayPrecip).toFixed(1)} mm</b></span><span>Max wind <b>{Math.round(todayWind)} {windUnit}</b></span><span>UV max <b>{Number(todayUV).toFixed(1)}</b></span></div>
        </div>
        <div className="forecast-sun-card">
          <span className="forecast-section-label">DAYLIGHT</span>
          <div className="sun-row"><span>Sunrise</span><strong>{formatDate(daily.sunrise?.[0], { hour: "numeric", minute: "2-digit" })}</strong></div>
          <div className="sun-track"><span></span></div>
          <div className="sun-row"><span>Sunset</span><strong>{formatDate(daily.sunset?.[0], { hour: "numeric", minute: "2-digit" })}</strong></div>
          <p>Daily maximum UV index: <b>{Number(todayUV).toFixed(1)}</b></p>
        </div>
      </section>

      <HourlyForecast weather={weather} tempUnit={tempUnit} />
      <DailyForecast weather={weather} tempUnit={tempUnit} />
    </div>
  );
}
