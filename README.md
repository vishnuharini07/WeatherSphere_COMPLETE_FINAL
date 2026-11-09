# WeatherSphere — Final CRA Project

A premium dark React weather dashboard with global search, live Open-Meteo weather, 24-hour and 7-day forecasts, air quality, Leaflet + OpenStreetMap interactive map, map-click weather lookup, favorites/history, unit switching, and Wikimedia/Wikipedia place imagery.

## Run

```bash
npm install
npm start
```

This project uses Create React App. Do not use Vite or `npm run dev`.

## Main features

- Live current weather
- Global place search, including smaller locations returned by Open-Meteo geocoding
- Current selected-place image from Wikimedia Commons / Wikipedia
- Interactive Leaflet world map
- Click map to reverse-geocode and load weather
- 24-hour hourly forecast
- 7-day forecast
- Air-quality dashboard
- Compare locations
- Celsius/Fahrenheit and km/h/mph controls
- Favorites and recent searches via localStorage
- Responsive premium dark UI

## APIs

- Weather + geocoding: Open-Meteo
- Map tiles: OpenStreetMap
- Mapping: Leaflet
- Place imagery: Wikimedia Commons / Wikipedia
