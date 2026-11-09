import React, { useEffect, useState } from "react";
import { searchLocations, getLiveWeather } from "../utils/weatherApi";
import { getWeatherInfo } from "../utils/weatherCodes";
import { useWeather } from "../context/WeatherContext";

function LocationPicker({ label, value, onSelect }) {
  const [query, setQuery] = useState(value?.name || "");
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  useEffect(() => setQuery(value?.name || ""), [value]);

  async function submit(e) {
    e.preventDefault();
    if (query.trim().length < 2) return;
    setSearching(true);
    try { setResults((await searchLocations(query.trim())).slice(0, 7)); }
    finally { setSearching(false); }
  }
  return <div className="compare-picker"><span>{label}</span><form onSubmit={submit}><input value={query} onChange={e => setQuery(e.target.value)} placeholder="City, town or village"/><button type="submit">{searching ? "..." : "Search"}</button></form>{results.length > 0 && <div className="compare-results">{results.map((p, i) => <button key={i} onClick={() => { onSelect(p); setResults([]); }}>{p.name}<small>{[p.admin1, p.country].filter(Boolean).join(", ")}</small></button>)}</div>}</div>;
}

function Card({ place, weather, tempUnit, windUnit, loading }) {
  if (!place) return <div className="compare-empty"><span>LOCATION</span><strong>Choose a place</strong><p>Search above to add a location to the comparison.</p></div>;
  if (loading || !weather) return <div className="compare-empty"><span>{place.name}</span><strong>Loading weather...</strong></div>;
  const c = weather.current; const info = getWeatherInfo(c.weather_code);
  return <article className="compare-weather-card"><div className="compare-card-head"><div><span>{place.country || "SELECTED LOCATION"}</span><h2>{place.name}</h2><p>{[place.admin1, place.admin2].filter(Boolean).join(", ")}</p></div><span className="compare-code">{info.short}</span></div><div className="compare-big-temp">{Math.round(c.temperature_2m)}°<small>{tempUnit}</small></div><b className="compare-condition">{info.label}</b><div className="compare-data-grid"><div><span>FEELS LIKE</span><strong>{Math.round(c.apparent_temperature)}°{tempUnit}</strong></div><div><span>HUMIDITY</span><strong>{c.relative_humidity_2m}%</strong></div><div><span>WIND</span><strong>{Math.round(c.wind_speed_10m)} {windUnit}</strong></div><div><span>PRESSURE</span><strong>{Math.round(c.surface_pressure)} hPa</strong></div><div><span>RAIN NOW</span><strong>{Number(c.precipitation || 0).toFixed(1)} mm</strong></div><div><span>CLOUD COVER</span><strong>{c.cloud_cover ?? "—"}%</strong></div></div></article>;
}

export default function Compare() {
  const { tempUnit, windUnit } = useWeather();
  const [a, setA] = useState(null), [b, setB] = useState(null), [wa, setWa] = useState(null), [wb, setWb] = useState(null), [la, setLa] = useState(false), [lb, setLb] = useState(false);
  async function select(place, setPlace, setWeather, setLoading) { const p = {...place, latitude: Number(place.latitude), longitude: Number(place.longitude)}; setPlace(p); setLoading(true); try { setWeather(await getLiveWeather(p.latitude, p.longitude, tempUnit, windUnit)); } catch { setWeather(null); } finally { setLoading(false); } }
  let insight = null;
  if (wa?.current && wb?.current) { const dt = wa.current.temperature_2m - wb.current.temperature_2m; const dh = wa.current.relative_humidity_2m - wb.current.relative_humidity_2m; insight = { dt, dh }; }
  return <div className="compare-page"><section className="compare-hero"><div><span className="eyebrow">DECISION VIEW · LIVE DATA</span><h1>Compare<br /><span>two places.</span></h1><p>Put two locations side by side and see exactly how their current conditions differ.</p></div><div className="compare-rule"><span>01</span><span>LOCATION A</span><i></i><span>02</span><span>LOCATION B</span></div></section><section className="compare-pickers"><LocationPicker label="LOCATION A" value={a} onSelect={p => select(p,setA,setWa,setLa)} /><LocationPicker label="LOCATION B" value={b} onSelect={p => select(p,setB,setWb,setLb)} /></section><section className="compare-cards"><Card place={a} weather={wa} tempUnit={tempUnit} windUnit={windUnit} loading={la}/><Card place={b} weather={wb} tempUnit={tempUnit} windUnit={windUnit} loading={lb}/></section>{insight && <section className="compare-insight"><span className="section-kicker">QUICK READ</span><h2>{Math.abs(insight.dt).toFixed(1)}° difference in temperature.</h2><p>{insight.dt > 0 ? a.name : b.name} is currently warmer. Humidity is {Math.abs(insight.dh).toFixed(0)} percentage points {insight.dh > 0 ? "higher" : "lower"} in {insight.dh > 0 ? a.name : b.name}.</p></section>}</div>;
}
