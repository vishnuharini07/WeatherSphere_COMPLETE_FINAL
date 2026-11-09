function WeatherStats({ weather, tempUnit }) {
  if (!weather || !weather.current) {
    return null;
  }

  const current = weather.current;

  const visibility =
    current.visibility !== undefined
      ? `${(current.visibility / 1000).toFixed(1)} km`
      : "N/A";

  const uv =
    current.uv_index !== undefined
      ? current.uv_index.toFixed(1)
      : "N/A";

  return (
    <section className="stats-grid">

      <div className="stat-card">
        <span className="stat-label">Humidity</span>
        <strong>{current.relative_humidity_2m}%</strong>
        <small>Relative humidity</small>
      </div>

      <div className="stat-card">
        <span className="stat-label">Wind</span>
        <strong>
          {Math.round(current.wind_speed_10m)}
        </strong>
        <small>
          {weather.current_units?.wind_speed_10m || "km/h"}
        </small>
      </div>

      <div className="stat-card">
        <span className="stat-label">Pressure</span>
        <strong>
          {Math.round(current.surface_pressure)}
        </strong>
        <small>hPa</small>
      </div>

      <div className="stat-card">
        <span className="stat-label">Visibility</span>
        <strong>{visibility}</strong>
        <small>Atmospheric visibility</small>
      </div>

      <div className="stat-card">
        <span className="stat-label">UV Index</span>
        <strong>{uv}</strong>
        <small>Solar radiation</small>
      </div>

      <div className="stat-card">
        <span className="stat-label">Cloud Cover</span>
        <strong>
          {current.cloud_cover !== undefined
            ? `${current.cloud_cover}%`
            : "N/A"}
        </strong>
        <small>Sky coverage</small>
      </div>

    </section>
  );
}

export default WeatherStats;