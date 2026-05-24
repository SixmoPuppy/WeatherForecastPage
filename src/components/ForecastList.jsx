import { getWeatherIcon } from '../api/weather.js'
import './ForecastList.css'

export default function ForecastList({ forecast }) {
  // 每天取一个代表数据（取每天中午的数据）
  const dailyForecasts = forecast.list.filter((item, index) => {
    return index % 8 === 0
  }).slice(0, 5)

  const getDayName = (timestamp) => {
    const date = new Date(timestamp * 1000)
    const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    if (date.toDateString() === today.toDateString()) return '今天'
    if (date.toDateString() === tomorrow.toDateString()) return '明天'
    return days[date.getDay()]
  }

  const getDateString = (timestamp) => {
    const date = new Date(timestamp * 1000)
    return `${date.getMonth() + 1}/${date.getDate()}`
  }

  return (
    <div className="forecast-list">
      <h3 className="forecast-list__title">📅 未来天气预报</h3>
      <div className="forecast-list__items">
        {dailyForecasts.map((item, index) => (
          <div key={index} className="forecast-item">
            <div className="forecast-item__day">{getDayName(item.dt)}</div>
            <div className="forecast-item__date">{getDateString(item.dt)}</div>
            <div className="forecast-item__icon">
              {getWeatherIcon(item.weather[0].icon)}
            </div>
            <div className="forecast-item__desc">{item.weather[0].description}</div>
            <div className="forecast-item__temps">
              <span className="forecast-item__high">{Math.round(item.main.temp_max)}°</span>
              <span className="forecast-item__separator">/</span>
              <span className="forecast-item__low">{Math.round(item.main.temp_min)}°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
