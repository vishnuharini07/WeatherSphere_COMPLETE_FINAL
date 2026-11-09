const WEATHER_API =
  "https://api.open-meteo.com/v1/forecast";

const GEOCODING_API =
  "https://geocoding-api.open-meteo.com/v1/search";

const AIR_API =
  "https://air-quality-api.open-meteo.com/v1/air-quality";


export async function getLiveWeather(
  latitude,
  longitude,
  temperatureUnit = "C",
  windUnit = "km/h"
) {

  const params = new URLSearchParams();

  params.set("latitude", latitude);
  params.set("longitude", longitude);

  params.set(
    "current",
    [
      "temperature_2m",
      "relative_humidity_2m",
      "apparent_temperature",
      "precipitation",
      "weather_code",
      "surface_pressure",
      "wind_speed_10m",
      "wind_direction_10m",
      "wind_gusts_10m",
      "cloud_cover",
      "is_day"
    ].join(",")
  );

  params.set(
    "hourly",
    [
      "temperature_2m",
      "relative_humidity_2m",
      "precipitation_probability",
      "precipitation",
      "weather_code",
      "wind_speed_10m",
      "wind_direction_10m",
      "uv_index",
      "visibility",
      "cloud_cover"
    ].join(",")
  );

  params.set(
    "daily",
    [
      "weather_code",
      "temperature_2m_max",
      "temperature_2m_min",
      "precipitation_probability_max",
      "precipitation_sum",
      "sunrise",
      "sunset",
      "uv_index_max",
      "wind_speed_10m_max"
    ].join(",")
  );

  params.set(
    "temperature_unit",
    temperatureUnit === "F"
      ? "fahrenheit"
      : "celsius"
  );

  params.set(
    "wind_speed_unit",
    windUnit === "mph"
      ? "mph"
      : "kmh"
  );

  params.set("timezone", "auto");

  params.set("forecast_days", "7");

  const response = await fetch(
    `${WEATHER_API}?${params.toString()}`
  );

  if (!response.ok) {
    const text = await response.text();

    console.error(
      "Open-Meteo error:",
      response.status,
      text
    );

    throw new Error(
      `Weather API returned ${response.status}`
    );
  }

  const data = await response.json();


  /* Find nearest hourly record */

  if (
    data.hourly &&
    data.hourly.time &&
    data.hourly.time.length
  ) {

    const currentTime =
      new Date(
        data.current.time
      ).getTime();

    let closestIndex = 0;

    let closestDifference =
      Infinity;

    data.hourly.time.forEach(
      (time, index) => {

        const difference =
          Math.abs(
            new Date(time).getTime() -
            currentTime
          );

        if (
          difference <
          closestDifference
        ) {
          closestDifference =
            difference;

          closestIndex =
            index;
        }

      }
    );


    data.current.visibility =
      data.hourly.visibility?.[
        closestIndex
      ] ?? null;


    data.current.uv_index =
      data.hourly.uv_index?.[
        closestIndex
      ] ?? null;
  }


  return data;
}


/* --------------------------------
   SEARCH
-------------------------------- */

export async function searchLocations(
  query
) {

  const params =
    new URLSearchParams();

  params.set(
    "name",
    query
  );

  params.set(
    "count",
    "100"
  );

  params.set(
    "language",
    "en"
  );

  params.set(
    "format",
    "json"
  );


  const response =
    await fetch(
      `${GEOCODING_API}?${params.toString()}`
    );


  if (!response.ok) {

    throw new Error(
      "Location search failed"
    );

  }


  const data =
    await response.json();


  return data.results || [];
}


/* --------------------------------
   AIR QUALITY
-------------------------------- */

export async function getAirQuality(
  latitude,
  longitude
) {

  const params =
    new URLSearchParams();

  params.set(
    "latitude",
    latitude
  );

  params.set(
    "longitude",
    longitude
  );

  params.set(
    "current",
    [
      "us_aqi",
      "pm10",
      "pm2_5",
      "carbon_monoxide",
      "nitrogen_dioxide",
      "sulphur_dioxide",
      "ozone"
    ].join(",")
  );

  params.set(
    "timezone",
    "auto"
  );


  const response =
    await fetch(
      `${AIR_API}?${params.toString()}`
    );


  if (!response.ok) {

    throw new Error(
      "Air quality request failed"
    );

  }


  return response.json();
}


/* --------------------------------
   REVERSE GEOCODING
-------------------------------- */

export async function reverseGeocode(
  latitude,
  longitude
) {

  const url =
    `https://api.bigdatacloud.net/data/reverse-geocode-client` +
    `?latitude=${latitude}` +
    `&longitude=${longitude}` +
    `&localityLanguage=en`;


  const response =
    await fetch(url);


  if (!response.ok) {

    throw new Error(
      "Reverse geocoding failed"
    );

  }


  const data =
    await response.json();


  return {

    name:
      data.locality ||
      data.city ||
      data.principalSubdivision ||
      "Selected Location",

    country:
      data.countryName || "",

    admin1:
      data.principalSubdivision || "",

    admin2:
      ""
  };
}