const searchBtn = document.querySelector("#searchBtn");
const backBtn = document.querySelector("#backBtn");
const cityInput = document.querySelector("#cityInput");
const flipCard = document.querySelector("#flipCard");
const errorMessage = document.querySelector("#errorMessage");

const API_KEY = "974fd5f580a45eaa22dd36ce32a4c617";

function getWeather(cityName) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`;

  errorMessage.textContent = "";

  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      if (data.cod != 200) {
        errorMessage.textContent = "City not found";
        return;
      }

      document.querySelector("#cityName").textContent = data.name;
      document.querySelector("#temperature").textContent = `${data.main.temp}°C`;
      document.querySelector("#condition").textContent = data.weather[0].description;
      document.querySelector("#humidity").textContent = `Humidity: ${data.main.humidity}%`;
      document.querySelector("#wind").textContent = `Wind: ${data.wind.speed} m/s`;
      document.querySelector("#feelsLike").textContent = `Feels like: ${data.main.feels_like}°C`;

      flipCard.classList.add("flipped");
    })
    .catch((error) => {
      errorMessage.textContent = "Something went wrong";
      console.log(error);
    });
}

searchBtn.addEventListener("click", () => {
  const cityName = cityInput.value.trim();

  if (cityName === "") {
    errorMessage.textContent = "Please enter a city name";
    return;
  }

  getWeather(cityName);
});

backBtn.addEventListener("click", () => {
  flipCard.classList.remove("flipped");
  cityInput.value = "";
  errorMessage.textContent = "";
});