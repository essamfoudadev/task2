const request = require("request")

// Nominatim (OpenStreetMap) geocoding. It needs no API key.
const GEOCODE_URL = "https://nominatim.openstreetmap.org/search"

const geocode = (placeName, callback) => {
    const url = GEOCODE_URL + "?format=json&limit=1&accept-language=en&q=" + encodeURIComponent(placeName)

    request({ url: url, json: true, headers: { "User-Agent": "task2-weather-app" } }, (error, response, body) => {
        if (error) {
            return callback("Unable to connect to the location service.", undefined)
        }

        if (!Array.isArray(body) || body.length === 0) {
            return callback("Unable to find that place. Try another name.", undefined)
        }

        const place = body[0]

        callback(undefined, {
            placeName: place.display_name,
            latitude: Number(place.lat),
            longitude: Number(place.lon)
        })
    })
}

module.exports = geocode
