import { useWeather } from "../context/WeatherContext";

export default function ErrorMessage() {
  const { error } = useWeather();
  if (!error) return null;
  return <div className="error-message"><strong>Weather data unavailable</strong><p>{error}</p></div>;
}
