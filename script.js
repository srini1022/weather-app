
const API_KEY = "c6c359877e8aec95bc4e96b9c269fe21"; // OpenWeatherMap API key
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";


async function fetchWeather(city) {
  const response = await fetch(
    `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`
  );
  return response.json();
}



async function searchWeather() {
  const city = document.getElementById("searchInput").value.trim();

  if (!city) {
    alert("Please enter a city name");
    return;
  }

  const data = await fetchWeather(city);
  console.log(data); // debug

  if (data.cod !== 200) {
    alert("City not found or API not active yet");
    return;
  }

  displayMainWeather(data, city);
}

function displayMainWeather(data, city) {
  document.getElementById("cityNameValue").innerText = city;

  document.getElementById("temp").innerText = data.main.temp;
  document.getElementById("min_temp").innerText = data.main.temp_min;
  document.getElementById("max_temp").innerText = data.main.temp_max;

  document.getElementById("humidity").innerText = data.main.humidity;
  document.getElementById("wind_speed").innerText = data.wind.speed;
  document.getElementById("wind_degrees").innerText = data.wind.deg;
  document.getElementById("feels_like").innerText = data.main.feels_like;

  document.getElementById("sunrise").innerText =
    new Date(data.sys.sunrise * 1000).toLocaleTimeString();

  document.getElementById("sunset").innerText =
    new Date(data.sys.sunset * 1000).toLocaleTimeString();
}


const commonCities = ["Shanghai", "Boston", "Lucknow", "Kolkata"];

async function loadCommonCities() {
  for (let city of commonCities) {
    const data = await fetchWeather(city);

    if (data.cod !== 200) continue;

    document.getElementById(`${city.toLowerCase()}_temp`).innerText =
      data.main.temp;

    document.getElementById(`${city.toLowerCase()}_humidity`).innerText =
      data.main.humidity;

    document.getElementById(`${city.toLowerCase()}_wind_speed`).innerText =
      data.wind.speed;
  }
}


loadCommonCities();
