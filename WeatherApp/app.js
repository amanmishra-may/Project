import { getWeather } from "./weather";

const base_Url = `https://geocoding-api.open-meteo.com/v1/search?name="Delhi"&count=1`;


const input = document.querySelector("#cityInput");
const search = document.querySelector("#searchBtn");
const city = document.querySelector("#cityName");
const temperature = document.querySelector("#temperature");
const desc = document.querySelector("#description");

const humidity = document.querySelector("#humidity");
const wind = document.querySelector("#windSpeed");


search.addEventListener("click", () => {
    city.textContent = input.value;

    const apiCity = input.value;
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${apiCity}&count=1`;


    fetch(geoUrl)
        .then((response) => {
            return response.json();
        })
        .then((data) => {

            const Latitude = data.results[0].latitude;
            const Longitude = data.results[0].longitude;

            const weather_url = `https://api.open-meteo.com/v1/forecast?latitude=${Latitude}&longitude=${Longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code`;



            fetch(weather_url)
                .then((response) => {
                    return response.json();
                })
                .then((data) => {
                    console.log(data);

                    const temp = Math.round(data.current.temperature_2m);
                    temperature.textContent = `${temp}°C`;

                    const humi = Math.round(data.current.relative_humidity_2m);
                    humidity.textContent = `${humi}%`;

                    const windSpeed = Math.round(data.current.wind_speed_10m);

                    wind.textContent = `${windSpeed}km/h`;



                });
        });

})