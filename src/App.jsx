import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const API_KEY = 'b54533c0fd7eef52a1fee9995d885bdd'
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'
const GEO_URL = 'https://api.openweathermap.org/geo/1.0/reverse'

function App() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [locationEnabled, setLocationEnabled] = useState(false)

  const fetchWeatherByCoords = async (lat, lon) => {
    try {
      setLoading(true)
      setError(null)
      const response = await axios.get(BASE_URL, {
        params: {
          lat: lat,
          lon: lon,
          appid: API_KEY,
          units: 'metric'
        }
      })
      setWeather(response.data)
      setCity(response.data.name)
    } catch (err) {
      setError('Failed to fetch weather data')
      setWeather(null)
    } finally {
      setLoading(false)
    }
  }

  const fetchWeatherByCity = async (cityName) => {
    try {
      setLoading(true)
      setError(null)
      const response = await axios.get(BASE_URL, {
        params: {
          q: cityName,
          appid: API_KEY,
          units: 'metric'
        }
      })
      setWeather(response.data)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch weather data')
      setWeather(null)
    } finally {
      setLoading(false)
    }
  }

  const getUserLocation = () => {
    if (navigator.geolocation) {
      setLoading(true)
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          setLocationEnabled(true)
          fetchWeatherByCoords(latitude, longitude)
        },
        (err) => {
          setError('Unable to access your location. Please allow location access or search manually.')
          setLoading(false)
          console.log(err)
        }
      )
    } else {
      setError('Geolocation is not supported by your browser')
    }
  }

  useEffect(() => {
    getUserLocation()
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (city.trim()) {
      fetchWeatherByCity(city)
    }
  }

  const handleLocationClick = () => {
    getUserLocation()
  }

  return (
    <div className="app">
      <div className="container">
        <h1>🌍 Weather App</h1>
        
        <div className="search-container">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Enter city name..."
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-button">Search</button>
          </form>
          <button 
            onClick={handleLocationClick}
            className="location-button"
            title="Get weather for your current location"
          >
            📍 Use My Location
          </button>
        </div>

        {loading && <p className="loading">Loading...</p>}
        {error && <p className="error">Error: {error}</p>}

        {weather && (
          <div className="weather-card">
            <h2>{weather.name}, {weather.sys.country}</h2>
            <div className="weather-info">
              <div className="temperature">
                <span className="temp-value">{Math.round(weather.main.temp)}°C</span>
                <span className="temp-feels">Feels like {Math.round(weather.main.feels_like)}°C</span>
              </div>
              <div className="description">
                <p className="main">{weather.weather[0].main}</p>
                <p className="detail">{weather.weather[0].description}</p>
                <img 
                  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                  alt={weather.weather[0].description}
                  className="weather-icon"
                />
              </div>
            </div>

            <div className="additional-info">
              <div className="info-item">
                <span className="label">Humidity</span>
                <span className="value">{weather.main.humidity}%</span>
              </div>
              <div className="info-item">
                <span className="label">Pressure</span>
                <span className="value">{weather.main.pressure} hPa</span>
              </div>
              <div className="info-item">
                <span className="label">Wind Speed</span>
                <span className="value">{weather.wind.speed} m/s</span>
              </div>
              <div className="info-item">
                <span className="label">Visibility</span>
                <span className="value">{(weather.visibility / 1000).toFixed(1)} km</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
