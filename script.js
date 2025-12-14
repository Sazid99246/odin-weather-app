async function getLocation(location) {
    const url = `https://api.openweathermap.org/geo/1.0/direct?q=${location}&limit=1&appid=134e511a873c8dcc6c9bf97568af7ef3`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.length === 0) {
        throw new Error("Location not found");
    }

    return data[0];
}

async function getWeatherData(location) {
    const locationData = await getLocation(location);
    const { lat, lon } = locationData;
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=134e511a873c8dcc6c9bf97568af7ef3`;
    const response = await fetch(url);
    return response.json();
}

async function getRequiredData(location) {
    const allData = await getWeatherData(location);

    return {
        temperature: allData.main.temp,
        status: allData.weather[0].main,
        icon: `https://openweathermap.org/img/wn/${allData.weather[0].icon}@2x.png`
    };
}


const form = document.querySelector("#weather-form");
const input = document.querySelector("#location");
const output = document.querySelector("#weather-output");

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
        console.log("Fetching weather...");
        const weather = await getRequiredData(input.value);
        console.log(weather);
        displayWeather(weather);
    } catch (error) {
        console.error(error.message);
        output.textContent = error.message;
    }
});

function displayWeather(data) {
    output.innerHTML = `
        <h2>${input.value}</h2>
        <p>Temperature: ${data.temperature}°C</p>
        <p>Status: ${data.status}</p>
        <img src="${data.icon}" alt="Weather icon">
    `;
}
