

class NetworkModel {
    static async fetchWeatherForecast() {
        const response = await fetch("http://localhost:5033/WeatherForecast");
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
    }
}

document.getElementById("loadWeatherBtn").addEventListener("click", async function () {
    try {
        const data = await NetworkModel.fetchWeatherForecast();
        const container = document.getElementById("weatherContainer");
        container.innerHTML = "";
        data.forEach((item) => {
            const card = document.createElement("div");
            card.classList.add("weather-card");
            card.innerHTML = `
                <p><strong>Date:</strong> ${item.date}</p>
                <p><strong>Temperature (C):</strong> ${item.temperatureC}</p>
                <p><strong>Temperature (F):</strong> ${item.temperatureF}</p>
                <p><strong>Summary:</strong> ${item.summary}</p>
            `;
            container.appendChild(card);
        });
    } catch (error) {
        console.error("Error:", error.message);
        document.getElementById("weatherContainer").innerHTML = `<p style='color:red;'>Failed to load weather data.</p>`;
    }
});