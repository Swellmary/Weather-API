
const apiKey = "be68a4d66b3747ee3dabc00079567373";
const apiURL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector('.search input');
const searchBtn = document.querySelector('.search button');
const weatherIcon = document.querySelector('.weather-icon');


async function checkWeather(city) {
    const response = await fetch(apiURL + city + `&appid=${apiKey}`);

    if (response.status == 404) {
        document.querySelector('.error').style.display = "block";
        document.querySelector('.weather').style.display = "none";
    } else {

        const data = await response.json();

        console.log(data);

        document.querySelector('.city').innerHTML = data.name + " City";
        document.querySelector('.temp').innerHTML = Math.round(data.main.temp) + "°c";
        document.querySelector('.humidity').innerHTML = data.main.humidity + "%";
        document.querySelector('.wind').innerHTML = data.wind.speed + " km/h";

        if (data.weather[0].main == "Clouds") {
            weatherIcon.src = "cloudy.png";
        } else if (data.weather[0].main == "Clear") {
            weatherIcon.src = "sun.png";
        } else if (data.weather[0].main == "Rain") {
            weatherIcon.src = "heavy-rain.png"; 
        } else if (data.weather[0].main == "Drizzler") {
            weatherIcon.src = "cloudy.png";
        } else if (data.weather[0].main == "Mist") {
            weatherIcon.src = "cloudy.png";
        }

        document.querySelector('.weather').style.display = "block";
        document.querySelector('.error').style.display = "none"
    }

}

searchBtn.addEventListener('click', ()=> {
    checkWeather(searchBox.value);
})

searchBox.addEventListener("keypress", (event) => {
  if (event.key === "Enter" || event.keyCode === 13) {
    event.preventDefault();
    searchBtn.click();
    checkWeather(searchBox.value);
  }
});