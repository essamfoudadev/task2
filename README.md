# Country Weather Finder

ملخص بالعربي: أداة تيرمنال بـNode بتاخد اسم دولة وتطبع مكانها ودرجة حرارتها وحالة الجو.

A small command-line tool. It asks for a country name, geocodes it, then prints the place name, latitude, longitude, temperature in Celsius and the weather condition in a boxed result.

## Stack

- Node.js, CommonJS
- `readline` for the prompt
- `request` 2.88.2 for the HTTP calls
- Two local modules, `utils/geocode.js` and `utils/forecast.js`, for the two API calls

## Run it locally

```bash
git clone https://github.com/essamfoudadev/task2.git
cd task2
npm install
npm start
```

`npm start` runs `node app.js`. Type a country name at the prompt.

## Known issue

`app.js` requires `./utils/geocode` and `./utils/forecast`, and neither file is in this repository, so a fresh clone stops with `Cannot find module './utils/geocode'`. The two modules need to go back into the repo before anyone can run it.

## What is deliberately out of scope

- No API key handling and no `.env`. The two modules are expected to hold whatever key the services need.
- One question, one answer, then the process exits.
- No tests, and the only error output is a printed message.

## Next

Put the two `utils` modules back, replace `request` with the built-in `fetch` since `request` is deprecated, and accept a city as well as a country.
