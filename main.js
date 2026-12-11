const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const statusMsg = document.getElementById("status-msg");
const weatherCard = document.getElementById("weather-card");

const weatherDescriptions = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  71: "Slight snow fall",
  73: "Moderate snow fall",
  75: "Heavy snow fall",
  80: "Rain showers",
  95: "Thunderstorm",
};

function showStatus(text, type) {
  statusMsg.textContent = text;
  statusMsg.className = "status " + type;
}

function hideStatus() {
  statusMsg.className = "status hidden";
}

async function fetchWeather(city) {
  showStatus("Searching city and loading weather...", "loading");
  weatherCard.classList.add("hidden");

  try {
    const geoUrl =
      "https://geocoding-api.open-meteo.com/v1/search?name=" +
      encodeURIComponent(city) +
      "&count=1&language=en&format=json";

    const geoResponse = await fetch(geoUrl);
    if (!geoResponse.ok) {
      throw new Error("Failed to connect to geocoding service.");
    }

    const geoData = await geoResponse.json();
    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("City not found. Please check the spelling.");
    }

    const location = geoData.results[0];
    const weatherUrl =
      "https://api.open-meteo.com/v1/forecast?latitude=" +
      location.latitude +
      "&longitude=" +
      location.longitude +
      "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m";

    const weatherResponse = await fetch(weatherUrl);
    if (!weatherResponse.ok) {
      throw new Error("Failed to fetch weather forecast.");
    }

    const weatherData = await weatherResponse.json();
    const current = weatherData.current;

    document.getElementById("city-name").textContent = location.name;
    document.getElementById("country-name").textContent =
      location.country || "Global";
    document.getElementById("temperature").textContent =
      Math.round(current.temperature_2m) + "°C";
    document.getElementById("weather-desc").textContent =
      weatherDescriptions[current.weather_code] || "Variable conditions";
    document.getElementById("feels-like").textContent =
      Math.round(current.apparent_temperature) + "°C";
    document.getElementById("humidity").textContent =
      current.relative_humidity_2m + "%";
    document.getElementById("wind-speed").textContent =
      Math.round(current.wind_speed_10m) + " km/h";

    hideStatus();
    weatherCard.classList.remove("hidden");
  } catch (error) {
    showStatus(error.message, "error");
  }
}

searchForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (city) {
    fetchWeather(city);
  }
});

fetchWeather("Milan");