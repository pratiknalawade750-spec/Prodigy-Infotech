function displayWeather(data, city) {
    const result = document.getElementById("weatherResult");

    result.innerHTML = `
        <h2>${city}</h2>
        <p>Temperature: ${data.current_condition[0].temp_C} °C</p>
        <p>Condition: ${data.current_condition[0].weatherDesc[0].value}</p>
        <p>Humidity: ${data.current_condition[0].humidity}%</p>
        <p>Wind Speed: ${data.current_condition[0].windspeedKmph} km/h</p>
    `;
}

function getWeatherByCity() {
    const city = document.getElementById("cityInput").value.trim();

    fetch(`https://wttr.in/${city}?format=j1`)
        .then(res => res.json())
        .then(data => displayWeather(data, city));
}

function getWeatherByLocation() {
    navigator.geolocation.getCurrentPosition(position => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        fetch(`https://wttr.in/${lat},${lon}?format=j1`)
            .then(res => res.json())
            .then(data => displayWeather(data, "Your Location"));
    });
}