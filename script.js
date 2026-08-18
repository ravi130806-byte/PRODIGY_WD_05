

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherCard = document.getElementById("weatherCard");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");

const errorMsg = document.getElementById("errorMsg");
const loading = document.getElementById("loading");



const API_KEY = "d56cf8cd578cc6172ca85b46c09422eb";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";


async function getWeather(city) {

  loading.classList.remove("hidden");
  errorMsg.classList.add("hidden");
  weatherCard.classList.add("hidden");

  try {
    const response = await fetch(
      `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`
    );

    const data = await response.json();

    if (data.cod !== 200) {
      throw new Error("City not found");
    }

    showWeather(data);

  } catch (error) {
    errorMsg.classList.remove("hidden");
  }

  loading.classList.add("hidden");
}
function getWeatherByLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      const response = await fetch(
        `${BASE_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();
      showWeather(data);
    }, () => {
      alert("Location permission denied!");
    });

  } else {
    alert("Geolocation not supported");
  }
}
function showWeather(data) {
  cityName.innerText = data.name;
  temperature.innerText = data.main.temp + "°C";
  description.innerText = data.weather[0].description;
  humidity.innerText = "Humidity: " + data.main.humidity + "%";
  wind.innerText = "Wind Speed: " + data.wind.speed + " km/h";

  const iconCode = data.weather[0].icon;
  weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  weatherCard.classList.remove("hidden");

  changeBackground(data.weather[0].main);
}


function changeBackground(condition) {

  if (condition.includes("Cloud")) {
    document.body.style.background =
      "linear-gradient(to right, #757f9a, #d7dde8)";
  }
  else if (condition.includes("Rain")) {
    document.body.style.background =
      "linear-gradient(to right, #314755, #26a0da)";
  }
  else if (condition.includes("Clear")) {
    document.body.style.background =
      "linear-gradient(to right, #fceabb, #f8b500)";
  }
  else if (condition.includes("Snow")) {
    document.body.style.background =
      "linear-gradient(to right, #e6dada, #274046)";
  }
  else {
    document.body.style.background =
      "linear-gradient(to right, #4facfe, #00f2fe)";
  }
}
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city !== "") {
    getWeather(city);
  }
});

cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});


window.addEventListener("load", () => {
  getWeatherByLocation();
});