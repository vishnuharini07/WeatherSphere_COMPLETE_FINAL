import { getWeatherInfo } from "../utils/weatherCodes";

function WeatherHero({ weather, location, tempUnit }) {
  if (!weather || !weather.current) {
    return null;
  }

  const current = weather.current;
  const info = getWeatherInfo(current.weather_code);

  const temperature = Math.round(current.temperature_2m);

  return (
    <section className={`weather-hero weather-${info.theme}`}>
      <div className="hero-overlay">
        <div className="hero-location">
          <span className="location-label">CURRENT LOCATION</span>

          <h1>{location.name}</h1>

          <p>
            {[
              location.admin1,
              location.country
            ]
              .filter(Boolean)
              .join(", ")}
          </p>
        </div>

        <div className="hero-weather">
          <div className="weather-symbol">
            {info.short}
          </div>

          <div className="temperature">
            {temperature}
            <span>°{tempUnit}</span>
          </div>

          <div className="condition">
            {info.label}
          </div>

          {current.apparent_temperature !== undefined && (
            <div className="feels-like">
              Feels like {Math.round(current.apparent_temperature)}°{tempUnit}
            </div>
          )}
        </div>

        <div className="hero-refresh">
          Live weather
          <span></span>
          Updates automatically
        </div>
      </div>
    </section>
  );
}

export default WeatherHero;