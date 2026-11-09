function getAQIStatus(aqi) {
  if (aqi === undefined || aqi === null) {
    return "Unavailable";
  }

  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Moderate";
  if (aqi <= 150) return "Unhealthy for sensitive groups";
  if (aqi <= 200) return "Unhealthy";
  if (aqi <= 300) return "Very unhealthy";

  return "Hazardous";
}

function AQICard({ airQuality }) {
  if (!airQuality || !airQuality.current) {
    return (
      <div className="aqi-card">
        <h2>Air Quality</h2>
        <p>Air quality data unavailable.</p>
      </div>
    );
  }

  const current = airQuality.current;

  const aqi = current.us_aqi;

  return (
    <div className="aqi-card">

      <div className="aqi-main">
        <span className="section-kicker">
          AIR QUALITY INDEX
        </span>

        <div className="aqi-number">
          {aqi ?? "--"}
        </div>

        <h2>{getAQIStatus(aqi)}</h2>
      </div>

      <div className="pollutants">

        <div className="pollutant">
          <span>PM2.5</span>
          <strong>
            {current.pm2_5?.toFixed(1) ?? "--"}
          </strong>
          <small>µg/m³</small>
        </div>

        <div className="pollutant">
          <span>PM10</span>
          <strong>
            {current.pm10?.toFixed(1) ?? "--"}
          </strong>
          <small>µg/m³</small>
        </div>

        <div className="pollutant">
          <span>CO</span>
          <strong>
            {current.carbon_monoxide?.toFixed(0) ?? "--"}
          </strong>
          <small>µg/m³</small>
        </div>

        <div className="pollutant">
          <span>NO₂</span>
          <strong>
            {current.nitrogen_dioxide?.toFixed(1) ?? "--"}
          </strong>
          <small>µg/m³</small>
        </div>

        <div className="pollutant">
          <span>SO₂</span>
          <strong>
            {current.sulphur_dioxide?.toFixed(1) ?? "--"}
          </strong>
          <small>µg/m³</small>
        </div>

        <div className="pollutant">
          <span>O₃</span>
          <strong>
            {current.ozone?.toFixed(1) ?? "--"}
          </strong>
          <small>µg/m³</small>
        </div>

      </div>

    </div>
  );
}

export default AQICard;