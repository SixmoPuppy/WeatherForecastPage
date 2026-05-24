import { getWeatherIcon } from '../api/weather.js'
import './WeatherCard.css'

export default function WeatherCard({ weather, cityName }) {
  const currentWeather = weather.weather[0]
  const icon = getWeatherIcon(currentWeather.icon)

  // 风向转换
  const getWindDirection = (deg) => {
    const directions = ['北', '东北', '东', '东南', '南', '西南', '西', '西北']
    return directions[Math.round(deg / 45) % 8]
  }

  return (
    <div className="weather-card">
      {weather.fromMock && (
        <div className="weather-card__badge">📢 演示数据（请配置API Key获取实时数据）</div>
      )}

      <div className="weather-card__header">
        <div className="weather-card__location">
          <h2>{weather.name}</h2>
          <span className="weather-card__country">{weather.sys.country}</span>
        </div>
        <div className="weather-card__description">
          {currentWeather.description}
        </div>
      </div>

      <div className="weather-card__main">
        <div className="weather-card__icon">{icon}</div>
        <div className="weather-card__temp">
          <span className="weather-card__temp-value">
            {Math.round(weather.main.temp)}
          </span>
          <span className="weather-card__temp-unit">°C</span>
        </div>
      </div>

      <div className="weather-card__feels">
        体感温度 {Math.round(weather.main.feels_like)}°C
      </div>

      <div className="weather-card__details">
        <div className="detail-item">
          <span className="detail-item__icon">💧</span>
          <span className="detail-item__label">湿度</span>
          <span className="detail-item__value">{weather.main.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-item__icon">💨</span>
          <span className="detail-item__label">风速</span>
          <span className="detail-item__value">{weather.wind.speed} m/s</span>
        </div>
        <div className="detail-item">
          <span className="detail-item__icon">🧭</span>
          <span className="detail-item__label">风向</span>
          <span className="detail-item__value">{getWindDirection(weather.wind.deg)}</span>
        </div>
        <div className="detail-item">
          <span className="detail-item__icon">👁️</span>
          <span className="detail-item__label">能见度</span>
          <span className="detail-item__value">{(weather.visibility / 1000).toFixed(1)} km</span>
        </div>
        <div className="detail-item">
          <span className="detail-item__icon">📊</span>
          <span className="detail-item__label">气压</span>
          <span className="detail-item__value">{weather.main.pressure} hPa</span>
        </div>
      </div>
    </div>
  )
}
