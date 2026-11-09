import React from "react";
import { useWeather } from "../context/WeatherContext";

const pollutantInfo = [
  ["pm2_5", "PM2.5", "Fine particles", "µg/m³"],
  ["pm10", "PM10", "Coarse particles", "µg/m³"],
  ["ozone", "O₃", "Ground-level ozone", "µg/m³"],
  ["nitrogen_dioxide", "NO₂", "Nitrogen dioxide", "µg/m³"],
  ["sulphur_dioxide", "SO₂", "Sulphur dioxide", "µg/m³"],
  ["carbon_monoxide", "CO", "Carbon monoxide", "µg/m³"]
];

function aqiStatus(aqi) {
  if (aqi == null) return ["Unavailable", "No AQI reading is available for this location."];
  if (aqi <= 50) return ["Good", "Air quality is considered satisfactory." ];
  if (aqi <= 100) return ["Moderate", "Air quality is acceptable; sensitive people may notice effects." ];
  if (aqi <= 150) return ["Sensitive groups", "Sensitive people may experience health effects." ];
  if (aqi <= 200) return ["Unhealthy", "Some people may experience health effects." ];
  if (aqi <= 300) return ["Very unhealthy", "Health alert: everyone may experience effects." ];
  return ["Hazardous", "Health warning conditions are possible." ];
}

function pollutantLevel(name, value) {
  if (value == null) return "No reading";
  if (name === "PM2.5") return value <= 15 ? "Low" : value <= 35 ? "Elevated" : "High";
  if (name === "PM10") return value <= 45 ? "Low" : value <= 100 ? "Elevated" : "High";
  return value < 40 ? "Low" : value < 100 ? "Moderate" : "Elevated";
}

export default function AirQuality() {
  const { location, airQuality, airLoading } = useWeather();
  const current = airQuality?.current;
  const aqi = current?.us_aqi;
  const [status, description] = aqiStatus(aqi);

  return (
    <div className="air-page">
      <section className="air-hero-new">
        <div>
          <span className="eyebrow">ATMOSPHERIC INTELLIGENCE · US AQI</span>
          <h1>Air quality<br /><span>at {location.name}.</span></h1>
          <p>Live pollutant readings for the selected location, presented as a clear environmental snapshot.</p>
        </div>
        <div className="aqi-dial">
          <span>US AQI</span>
          <strong>{aqi == null ? "—" : Math.round(aqi)}</strong>
          <b>{status}</b>
        </div>
      </section>

      {airLoading && !current ? <div className="empty-card">Loading atmospheric measurements...</div> : !current ? <div className="empty-card">Air quality data is unavailable for this location.</div> : (
        <>
          <section className="air-summary-grid">
            <div className="air-status-card"><span className="air-label">CURRENT ASSESSMENT</span><h2>{status}</h2><p>{description}</p></div>
            <div className="air-metric-card"><span>PM2.5</span><strong>{Number(current.pm2_5 ?? 0).toFixed(1)}</strong><small>µg/m³ · {pollutantLevel("PM2.5", current.pm2_5)}</small></div>
            <div className="air-metric-card"><span>PM10</span><strong>{Number(current.pm10 ?? 0).toFixed(1)}</strong><small>µg/m³ · {pollutantLevel("PM10", current.pm10)}</small></div>
          </section>

          <section className="pollutant-section">
            <div className="section-heading"><div><span className="section-kicker">POLLUTANT BREAKDOWN</span><h2>What is in the air?</h2></div><p>Concentrations are reported in micrograms per cubic metre.</p></div>
            <div className="pollutant-grid">
              {pollutantInfo.map(([key, label, name, unit]) => <article className="pollutant-card" key={key}><div><span>{label}</span><small>{name}</small></div><strong>{current[key] == null ? "—" : Number(current[key]).toFixed(1)}</strong><div className="pollutant-bottom"><span>{unit}</span><b>{pollutantLevel(label, current[key])}</b></div></article>)}
            </div>
          </section>

          <section className="aqi-guide"><div><span className="section-kicker">READING THE INDEX</span><h2>US AQI scale</h2></div><div className="aqi-scale"><span><b>0–50</b> Good</span><span><b>51–100</b> Moderate</span><span><b>101–150</b> Sensitive groups</span><span><b>151–200</b> Unhealthy</span><span><b>201–300</b> Very unhealthy</span><span><b>301+</b> Hazardous</span></div></section>
        </>
      )}
    </div>
  );
}
