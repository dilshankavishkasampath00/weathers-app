# Weather App

A modern React weather application built with Vite that displays current weather information using the OpenWeather API.

## ✨ Features

- 🔍 Search weather by city name
- 🌡️ Display current temperature and "feels like" temperature  
- 💧 Show humidity, pressure, wind speed, and visibility
- 🎨 Beautiful gradient UI with responsive design
- ⚡ Fast performance with Vite
- 🔄 Real-time weather updates
- 📱 Mobile-friendly interface

## 🚀 Live Demo

Visit your weather app at: **https://dilshankavishkasampath00.github.io/weathers-app/**

## 🛠️ Technologies

- **React 18**: Modern UI library
- **Vite**: Ultra-fast build tool
- **Axios**: HTTP requests
- **OpenWeather API**: Real-time weather data

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌍 Usage

1. Enter any city name in the search box
2. Press Enter or click Search
3. View real-time weather information including:
   - Current temperature
   - Weather conditions
   - Humidity and pressure
   - Wind speed
   - Visibility
   - Weather icons

## 🔧 Configuration

The app uses the OpenWeather API. Your API key is configured in `src/App.jsx`.

## 📁 Project Structure

```
weathers-app/
├── src/
│   ├── App.jsx          # Main component
│   ├── App.css          # App styles
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── .github/workflows/   # GitHub Actions
├── index.html           # HTML template
├── vite.config.js       # Vite config
└── package.json         # Dependencies
```

## 🚀 Deployment

This app is automatically deployed to GitHub Pages via GitHub Actions on every push to the `main` branch.

## 📝 License

Open source - feel free to use and modify!
