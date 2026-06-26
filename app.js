const readline = require("readline")
const geocode  = require("./utils/geocode")
const forecast = require("./utils/forecast")

const rl = readline.createInterface({
    input:  process.stdin,
    output: process.stdout
})

console.log("============================================")
console.log("       🌍  Country Weather Finder  🌍       ")
console.log("============================================\n")

rl.question("Enter country name: ", (country) => {
    rl.close()

    const trimmed = country.trim()

    if (!trimmed) {
        console.log("\n❌ Error: Please provide a country name.\n")
        process.exit(1)
    }

    console.log("\n⏳ Fetching location data for \"" + trimmed + "\"...\n")

    geocode(trimmed, (geoError, geoData) => {

        if (geoError) {
            console.log("❌ Geocoding Error: " + geoError)
            process.exit(1)
        }

        console.log("⏳ Fetching weather data...\n")

        forecast(geoData.latitude, geoData.longitude, (weatherError, weatherData) => {

            if (weatherError) {
                console.log("❌ Weather Error: " + weatherError)
                process.exit(1)
            }

            console.log("============================================")
            console.log("         📍 Results for: " + trimmed.toUpperCase())
            console.log("============================================")
            console.log("  Place         : " + geoData.placeName)
            console.log("  Latitude      : " + geoData.latitude)
            console.log("  Longitude     : " + geoData.longitude)
            console.log("  Temperature   : " + weatherData.temperature + " °C")
            console.log("  Condition     : " + weatherData.condition)
            console.log("============================================\n")
        })
    })
})
