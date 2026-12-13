const request = require("request")

// Open-Meteo current weather. It needs no API key.
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast"

// WMO weather interpretation codes used by Open-Meteo.
const CONDITIONS = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    56: "Light freezing drizzle",
    57: "Dense freezing drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    66: "Light freezing rain",
    67: "Heavy freezing rain",
    71: "Slight snow",
    73: "Moderate snow",
    75: "Heavy snow",
    77: "Snow grains",
    80: "Slight rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",
    85: "Slight snow showers",
    86: "Heavy snow showers",
    95: "Thunderstorm",
    96: "Thunderstorm with slight hail",
    99: "Thunderstorm with heavy hail"
}

const forecast = (latitude, longitude, callback) => {
    const url = FORECAST_URL + "?latitude=" + latitude + "&longitude=" + longitude + "&current=temperature_2m,weather_code"

    request({ url: url, json: true }, (error, response, body) => {
        if (error) {
            return callback("Unable to connect to the weather service.", undefined)
        }

        if (!body || !body.current) {
            return callback("Unable to get the weather for that location.", undefined)
        }

        callback(undefined, {
            temperature: body.current.temperature_2m,
            condition: CONDITIONS[body.current.weather_code] || "Unknown"
        })
    })
}

module.exports = forecast
