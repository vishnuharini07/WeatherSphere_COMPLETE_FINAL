import { useWeather } from "../context/WeatherContext";

export default function Loading() {
  const { loading, weather } = useWeather();
  if (!loading || weather) return null;
  return <div className="global-loading"><div className="loading-spinner" /><span>Loading live weather...</span></div>;
}
