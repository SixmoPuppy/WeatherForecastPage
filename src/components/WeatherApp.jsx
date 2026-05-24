import { useState } from 'react'
import { getCurrentWeather, getForecast } from '../api/weather.js'
import SearchBar from './SearchBar.jsx'
import WeatherCard from './WeatherCard.jsx'
import ForecastList from './ForecastList.jsx'
import './WeatherApp.css'

export default function WeatherApp() {
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [cityName, setCityName] = useState('')

  const handleSearch = async (city) => {
    if (!city.trim()) return

    setLoading(true)
    setError('')
    setCityName(city)

    try {
      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeather(city),
        getForecast(city)
      ])
      setWeather(weatherData)
      setForecast(forecastData)
    } catch (err) {
      setError(err.message || '获取天气数据失败，请稍后再试')
      setWeather(null)
      setForecast(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="weather-app">
      <h1 className="weather-app__title">
        🌈 天气预报
      </h1>
      <p className="weather-app__subtitle">
        查询全球城市天气，掌握每日气象动态
      </p>

      <SearchBar onSearch={handleSearch} loading={loading} />

      {loading && (
        <div className="weather-app__loading">
          <div className="spinner"></div>
          <p>正在获取天气数据...</p>
        </div>
      )}

      {error && (
        <div className="weather-app__error">
          <span>😢</span> {error}
        </div>
      )}

      {weather && !loading && (
        <>
          <WeatherCard weather={weather} cityName={cityName} />
          {forecast && <ForecastList forecast={forecast} />}
        </>
      )}

      {!weather && !loading && !error && (
        <div className="weather-app__empty">
          <div className="weather-app__empty-icon">🌍</div>
          <p>请输入城市名称，开始查询天气吧！</p>
          <div className="weather-app__suggestions">
            <span>热门城市：</span>
            {['北京', '上海', '广州', '深圳', '东京'].map(city => (
              <button
                key={city}
                className="suggestion-btn"
                onClick={() => handleSearch(city)}
              >
                {city}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
