const apiKey = 'fe7e588c37d634ae10747d47033759d8'; // Replace with your OpenWeatherMap API key

function displayWeather(data) {
  const result = document.getElementById('weatherResult');
  result.innerHTML = `
    <h2 class="text-xl font-semibold">${data.name}, ${data.sys.country}</h2>
    <p>🌡 Temperature: ${data.main.temp} °C</p>
    <p>🌤 Condition: ${data.weather[0].description}</p>
    <p>💧 Humidity: ${data.main.humidity}%</p>
    <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
  `;
}

function fetchWeather(lat, lon) {
  fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`)
    .then(res => res.json())
    .then(displayWeather)
    .catch(err => alert('Error fetching weather: ' + err));
}

function fetchWeatherByCity() {
  const city = document.getElementById('cityInput').value;
  if (!city) return alert('Please enter a city name.');

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
    .then(res => res.json())
    .then(data => {
      if (data.cod !== 200) throw data.message;
      displayWeather(data);
    })
    .catch(err => alert('City not found: ' + err));
}

function fetchWeatherByGeolocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        fetchWeather(position.coords.latitude, position.coords.longitude);
      },
      () => {
        alert('Geolocation permission denied.');
      }
    );
  } else {
    alert('Geolocation not supported by your browser.');
  }
}
