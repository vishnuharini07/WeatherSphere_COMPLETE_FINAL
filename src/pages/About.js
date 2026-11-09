import React from "react";

const features = [
  ["01", "Live conditions", "Temperature, feels-like temperature, humidity, pressure, visibility, UV, cloud cover and wind at a glance."],
  ["02", "Hourly intelligence", "A scrollable 24-hour view shows temperature, weather conditions and precipitation probability."],
  ["03", "Seven-day planning", "Daily highs and lows, precipitation probability, sunrise, sunset and maximum wind help you plan ahead."],
  ["04", "Air quality", "US AQI plus PM2.5, PM10, carbon monoxide, nitrogen dioxide, sulphur dioxide and ozone."],
  ["05", "Global map", "Explore the planet visually with Leaflet and OpenStreetMap, then click a coordinate to discover its weather."],
  ["06", "Place context", "Selected locations can be paired with Wikimedia/Wikipedia imagery so the dashboard feels connected to the real place."],
];

const stack = ["React", "JavaScript", "Open-Meteo API", "Leaflet", "OpenStreetMap", "Wikimedia Commons"];

export default function About() {
  return <div className="about-page">
    <section className="about-hero">
      <div>
        <span className="eyebrow">ABOUT WEATHERSPHERE</span>
        <h1>Weather data,<br /><span>without the noise.</span></h1>
        <p>WeatherSphere is a dark, responsive weather intelligence platform built to make global environmental data easier to understand. It combines live observations, forecasts, air quality, maps and visual place context into one coherent interface.</p>
        <div className="about-pills"><span>LIVE DATA</span><span>GLOBAL SEARCH</span><span>INTERACTIVE MAP</span></div>
      </div>
      <div className="about-orbit"><div className="orbit-ring ring-one" /><div className="orbit-ring ring-two" /><div className="orbit-core"><small>WEATHER</small><strong>24/7</strong><span>GLOBAL VIEW</span></div></div>
    </section>

    <section className="about-story"><div><span className="section-number">01</span><h2>Designed around the way people actually read weather.</h2></div><div><p>Weather applications often expose a wall of numbers without telling the user what matters. WeatherSphere uses hierarchy: the current condition comes first, supporting atmospheric measurements follow, and forecasts provide the next layer of context.</p><p>The result is a dashboard that can answer a quick question in seconds while still providing enough depth for exploration, comparison and planning.</p></div></section>

    <section className="about-section"><div className="about-heading"><span className="eyebrow">WHAT YOU CAN DO</span><h2>One platform. Six weather layers.</h2></div><div className="about-feature-grid">{features.map(([n,t,d]) => <article className="about-feature" key={n}><div><span>{n}</span><span>WEATHERSPHERE</span></div><h3>{t}</h3><p>{d}</p></article>)}</div></section>

    <section className="about-tech"><div><span className="eyebrow">TECHNOLOGY</span><h2>Built as a real React application.</h2><p>The application uses reusable components, shared state through React Context, asynchronous API requests, browser geolocation, local storage and Leaflet-based mapping.</p></div><div className="stack-grid">{stack.map((item,i)=><div className="stack-item" key={item}><span>0{i+1}</span><strong>{item}</strong></div>)}</div></section>

    <section className="about-flow"><div><span className="eyebrow">DATA FLOW</span><h2>From a place name to a weather story.</h2></div><div className="flow-list"><div><span>01</span><b>Choose a location</b><p>Search a city, town or smaller place, use browser location, or click directly on the map.</p></div><div><span>02</span><b>Resolve coordinates</b><p>Open-Meteo geocoding or reverse geocoding converts the selected place or point into coordinates.</p></div><div><span>03</span><b>Fetch live layers</b><p>Weather, air-quality and place-image requests run asynchronously and update the shared application state.</p></div><div><span>04</span><b>Visualize clearly</b><p>Reusable React components transform the API response into cards, forecasts, statistics and map context.</p></div></div></section>

    <section className="about-values"><div><span className="eyebrow">DESIGN PRINCIPLES</span><h2>Clear first.<br />Detailed when needed.</h2></div><div className="value-grid"><div><b>01</b><strong>Hierarchy</strong><p>The current temperature is the visual anchor, not a collection of competing numbers.</p></div><div><b>02</b><strong>Consistency</strong><p>Every page shares the same dark visual language, spacing system and interaction patterns.</p></div><div><b>03</b><strong>Exploration</strong><p>Search, map clicks, history and comparison make the app useful beyond one location.</p></div><div><b>04</b><strong>Responsiveness</strong><p>The interface adapts from large desktop dashboards to smaller screens without losing the important information.</p></div></div></section>

    <section className="about-final"><span className="eyebrow">WEATHERSPHERE</span><h2>See the weather.<br />Understand the world.</h2><p>Live global weather intelligence presented with clarity.</p></section>
  </div>;
}
