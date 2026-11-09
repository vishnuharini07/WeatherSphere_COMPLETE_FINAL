export function getWeatherInfo(code) {
  const weather = {
    0: {
      label: "Clear sky",
      short: "CLR",
      theme: "clear"
    },

    1: {
      label: "Mainly clear",
      short: "CLR",
      theme: "clear"
    },

    2: {
      label: "Partly cloudy",
      short: "CLD",
      theme: "cloudy"
    },

    3: {
      label: "Overcast",
      short: "CLD",
      theme: "cloudy"
    },

    45: {
      label: "Fog",
      short: "FOG",
      theme: "fog"
    },

    48: {
      label: "Depositing rime fog",
      short: "FOG",
      theme: "fog"
    },

    51: {
      label: "Light drizzle",
      short: "DRZ",
      theme: "rain"
    },

    53: {
      label: "Moderate drizzle",
      short: "DRZ",
      theme: "rain"
    },

    55: {
      label: "Dense drizzle",
      short: "DRZ",
      theme: "rain"
    },

    61: {
      label: "Slight rain",
      short: "RAIN",
      theme: "rain"
    },

    63: {
      label: "Moderate rain",
      short: "RAIN",
      theme: "rain"
    },

    65: {
      label: "Heavy rain",
      short: "RAIN",
      theme: "rain"
    },

    71: {
      label: "Slight snow",
      short: "SNW",
      theme: "snow"
    },

    73: {
      label: "Moderate snow",
      short: "SNW",
      theme: "snow"
    },

    75: {
      label: "Heavy snow",
      short: "SNW",
      theme: "snow"
    },

    80: {
      label: "Rain showers",
      short: "RAIN",
      theme: "rain"
    },

    81: {
      label: "Moderate rain showers",
      short: "RAIN",
      theme: "rain"
    },

    82: {
      label: "Violent rain showers",
      short: "RAIN",
      theme: "rain"
    },

    95: {
      label: "Thunderstorm",
      short: "STORM",
      theme: "storm"
    },

    96: {
      label: "Thunderstorm with hail",
      short: "STORM",
      theme: "storm"
    },

    99: {
      label: "Thunderstorm with heavy hail",
      short: "STORM",
      theme: "storm"
    }
  };

  return (
    weather[code] || {
      label: "Unknown weather",
      short: "N/A",
      theme: "default"
    }
  );
}