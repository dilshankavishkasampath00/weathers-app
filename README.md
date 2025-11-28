# Weather App

A modern React weather application built with Vite that displays current weather information using the OpenWeather API.

## Features

- 🔍 Search weather by city name
- 🌡️ Display current temperature and "feels like" temperature
- 💧 Show humidity, pressure, wind speed, and visibility
- 🎨 Beautiful gradient UI with responsive design
- ⚡ Fast performance with Vite
- 🔄 Real-time weather updates

## Technologies

- **React 18**: UI library
- **Vite**: Build tool and dev server
- **Axios**: HTTP client for API requests
- **OpenWeather API**: Weather data provider

## Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Setup Steps

1. Clone or navigate to the project directory:
   ```bash
   cd weather-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000`

## Configuration

The API key is already configured in `src/App.jsx`:
```javascript
const API_KEY = 'b54533c0fd7eef52a1fee9995d885bdd'
```

## Usage

1. Enter a city name in the search box
2. Click the "Search" button or press Enter
3. View the current weather information for that city

## Build

To create a production build:

```bash
npm run build
```

The build output will be in the `dist` directory.

## Preview

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
weather-app/
├── src/
│   ├── App.jsx          # Main weather component
│   ├── App.css          # App styles
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
└── package.json         # Project dependencies
```

## API Reference

This app uses the OpenWeather API's Current Weather Data endpoint:
- **Endpoint**: `https://api.openweathermap.org/data/2.5/weather`
- **Documentation**: https://openweathermap.org/current

## License

This project is open source and available under the MIT License.
