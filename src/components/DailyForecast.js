import { getWeatherInfo } from "../utils/weatherCodes";

function DailyForecast({ weather, tempUnit }) {
  if (!weather || !weather.daily) {
    return null;
  }

  const daily = weather.daily;

  const formatDay = (date, index) => {
    if (index === 0) return "Today";

    return new Date(date).toLocaleDateString([], {
      weekday: "short"
    });
  };

  return (
    <section className="forecast-section">

      <div className="section-heading">
        <div>
          <span className="section-kicker">7 DAYS</span>
          <h2>Daily Forecast</h2>
        </div>
      </div>

      <div className="daily-container">

        {daily.time.map((date, index) => {
          const info = getWeatherInfo(
            daily.weather_code[index]
          );

          return (
            <div className="daily-card" key={date}>

              <div className="daily-day">
                {formatDay(date, index)}
              </div>

              <div className="daily-condition">
                <span className="daily-symbol">
                  {info.short}
                </span>

                <span>{info.label}</span>
              </div>

              <div className="daily-temperature">
                <strong>
                  {Math.round(
                    daily.temperature_2m_max[index]
                  )}°{tempUnit}
                </strong>

                <span>
                  {Math.round(
                    daily.temperature_2m_min[index]
                  )}°{tempUnit}
                </span>
              </div>

              <div className="daily-rain">
                {daily.precipitation_probability_max
                  ? daily.precipitation_probability_max[index]
                  : 0}%
              </div>

            </div>
          );
        })}

      </div>
    </section>
  );
}

export default DailyForecast;