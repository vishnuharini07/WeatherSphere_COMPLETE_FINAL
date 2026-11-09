import { getWeatherInfo } from "../utils/weatherCodes";

function HourlyForecast({ weather, tempUnit }) {
  if (!weather || !weather.hourly) {
    return null;
  }

  const hourly = weather.hourly;

  const items = hourly.time
    .map((time, index) => ({
      time,
      temperature: hourly.temperature_2m[index],
      weatherCode: hourly.weather_code[index],
      precipitation: hourly.precipitation_probability
        ? hourly.precipitation_probability[index]
        : 0
    }))
    .slice(0, 24);

  const formatTime = (time) => {
    return new Date(time).toLocaleTimeString([], {
      hour: "numeric"
    });
  };

  return (
    <section className="forecast-section">

      <div className="section-heading">
        <div>
          <span className="section-kicker">NEXT 24 HOURS</span>
          <h2>Hourly Forecast</h2>
        </div>
      </div>

      <div className="hourly-container">
        {items.map((item, index) => {
          const info = getWeatherInfo(item.weatherCode);

          return (
            <div className="hour-card" key={`${item.time}-${index}`}>
              <span className="hour-time">
                {index === 0 ? "Now" : formatTime(item.time)}
              </span>

              <span className="hour-symbol">
                {info.short}
              </span>

              <strong>
                {Math.round(item.temperature)}°{tempUnit}
              </strong>

              <span className="rain-probability">
                {item.precipitation || 0}%
              </span>
            </div>
          );
        })}
      </div>

    </section>
  );
}

export default HourlyForecast;