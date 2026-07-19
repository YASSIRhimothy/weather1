const button = document.getElementById("searchBtn");

const cityInput = document.getElementById("cityInput");

const city = document.getElementById("city");

const temperature = document.getElementById("temperature");

const description = document.getElementById("description");


// When button is clicked
button.onclick = async function () {

    let chosenCity = cityInput.value;


    if (chosenCity === "") {
        alert("Please enter a city name 🌍");
        return;
    }


    // Show loading
    city.innerHTML = "Searching... 🔎";
    temperature.innerHTML = "";
    description.innerHTML = "";


    try {


        // Find city coordinates
        let locationResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${chosenCity}&count=1`
        );


        let locationData = await locationResponse.json();



        if (!locationData.results) {

            city.innerHTML = "City not found ❌";

            return;

        }



        let latitude = locationData.results[0].latitude;

        let longitude = locationData.results[0].longitude;



        let realCity = locationData.results[0].name;



        // Get weather
        let weatherResponse = await fetch(

            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`

        );



        let weatherData = await weatherResponse.json();



        let weather = weatherData.current;



        city.innerHTML = realCity;



        temperature.innerHTML =
        `
        🌡️ Temperature: ${weather.temperature_2m}°C
        <br>
        🔥 Feels like: ${weather.apparent_temperature}°C
        `;



        description.innerHTML =
        `
        ${getWeather(weather.weather_code)}
        <br>
        💧 Humidity: ${weather.relative_humidity_2m}%
        <br>
        🌬️ Wind: ${weather.wind_speed_10m} km/h
        `;



    }


    catch(error) {

        city.innerHTML = "Something went wrong 😢";

        console.log(error);

    }

};



// Converts weather numbers into words
function getWeather(code) {


    if (code === 0) {

        return "☀️ Clear Sky";

    }


    else if (code <= 3) {

        return "🌤️ Partly Cloudy";

    }


    else if (code >= 45 && code <= 48) {

        return "🌫️ Foggy";

    }


    else if (code >= 51 && code <= 67) {

        return "🌧️ Rain";

    }


    else if (code >= 71 && code <= 77) {

        return "❄️ Snow";

    }


    else if (code >= 80 && code <= 82) {

        return "🌦️ Rain Showers";

    }


    else if (code >= 95) {

        return "⛈️ Thunderstorm";

    }


    else {

        return "🌍 Unknown Weather";

    }

}