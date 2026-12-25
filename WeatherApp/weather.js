export function getWeather(code) {
    const weather = {
        0: { text: "Clear Sky", icon: "☀️" },
        1: { text: "Mainly Clear", icon: "🌤️" },
        2: { text: "Partly Cloudy", icon: "⛅" },
        3: { text: "Overcast", icon: "☁️" },
        45: { text: "Foggy", icon: "🌫️" },
        61: { text: "Light Rain", icon: "🌧️" },
        95: { text: "Thunderstorm", icon: "⛈️" }
    };

    return weather[code] || { text: "Unknown", icon: "❔" };
}
