// 天气API服务
// 使用 OpenWeatherMap 免费 API
// 请在此处替换为您自己的 API Key（在 https://openweathermap.org/api 免费注册获取）

const API_KEY = 'YOUR_API_KEY_HERE'
const BASE_URL = 'https://api.openweathermap.org/data/2.5'

// 模拟天气数据（当API Key未配置时使用）
const mockWeatherData = {
  Beijing: {
    name: '北京',
    main: { temp: 22, feels_like: 20, humidity: 45, pressure: 1013 },
    weather: [{ id: 800, main: '晴', description: '晴', icon: '01d' }],
    wind: { speed: 3.5, deg: 180 },
    sys: { country: 'CN' },
    visibility: 10000
  },
  Shanghai: {
    name: '上海',
    main: { temp: 26, feels_like: 28, humidity: 72, pressure: 1010 },
    weather: [{ id: 801, main: '多云', description: '多云', icon: '02d' }],
    wind: { speed: 4.2, deg: 150 },
    sys: { country: 'CN' },
    visibility: 8000
  },
  Guangzhou: {
    name: '广州',
    main: { temp: 30, feels_like: 33, humidity: 80, pressure: 1008 },
    weather: [{ id: 500, main: '小雨', description: '小雨', icon: '10d' }],
    wind: { speed: 2.8, deg: 200 },
    sys: { country: 'CN' },
    visibility: 6000
  },
  Shenzhen: {
    name: '深圳',
    main: { temp: 29, feels_like: 32, humidity: 78, pressure: 1009 },
    weather: [{ id: 802, main: '阴', description: '阴天', icon: '03d' }],
    wind: { speed: 3.0, deg: 190 },
    sys: { country: 'CN' },
    visibility: 7000
  },
  Tokyo: {
    name: '东京',
    main: { temp: 18, feels_like: 16, humidity: 55, pressure: 1015 },
    weather: [{ id: 803, main: '多云', description: '多云', icon: '04d' }],
    wind: { speed: 5.0, deg: 250 },
    sys: { country: 'JP' },
    visibility: 9000
  }
}

const mockForecastData = {
  list: [
    { dt: Date.now() / 1000 + 86400, main: { temp: 24, temp_min: 20, temp_max: 26 }, weather: [{ id: 800, main: '晴', description: '晴', icon: '01d' }] },
    { dt: Date.now() / 1000 + 172800, main: { temp: 22, temp_min: 18, temp_max: 25 }, weather: [{ id: 801, main: '多云', description: '多云', icon: '02d' }] },
    { dt: Date.now() / 1000 + 259200, main: { temp: 20, temp_min: 17, temp_max: 23 }, weather: [{ id: 500, main: '小雨', description: '小雨', icon: '10d' }] },
    { dt: Date.now() / 1000 + 345600, main: { temp: 25, temp_min: 21, temp_max: 28 }, weather: [{ id: 800, main: '晴', description: '晴', icon: '01d' }] },
    { dt: Date.now() / 1000 + 432000, main: { temp: 23, temp_min: 19, temp_max: 27 }, weather: [{ id: 802, main: '阴', description: '阴天', icon: '03d' }] }
  ]
}

// 天气图标映射
const weatherIcons = {
  '01d': '☀️', '01n': '🌙',
  '02d': '⛅', '02n': '☁️',
  '03d': '☁️', '03n': '☁️',
  '04d': '☁️', '04n': '☁️',
  '09d': '🌧️', '09n': '🌧️',
  '10d': '🌦️', '10n': '🌧️',
  '11d': '⛈️', '11n': '⛈️',
  '13d': '❄️', '13n': '❄️',
  '50d': '🌫️', '50n': '🌫️',
}

export function getWeatherIcon(iconCode) {
  return weatherIcons[iconCode] || '🌤️'
}

// 获取当前天气
export async function getCurrentWeather(city) {
  // 如果未配置API Key，使用模拟数据
  if (API_KEY === 'YOUR_API_KEY_HERE') {
    return new Promise((resolve) => {
      setTimeout(() => {
        const cityData = mockWeatherData[city]
        if (cityData) {
          resolve({ ...cityData, fromMock: true })
        } else {
          // 为未预设的城市生成随机数据
          const randomTemp = Math.floor(Math.random() * 20) + 10
          resolve({
            name: city,
            main: {
              temp: randomTemp,
              feels_like: randomTemp - 2,
              humidity: Math.floor(Math.random() * 40) + 40,
              pressure: Math.floor(Math.random() * 30) + 1000
            },
            weather: [{ id: 800, main: '晴', description: '晴', icon: '01d' }],
            wind: { speed: Math.floor(Math.random() * 6) + 1, deg: Math.floor(Math.random() * 360) },
            sys: { country: 'CN' },
            visibility: 10000,
            fromMock: true
          })
        }
      }, 500)
    })
  }

  // 使用真实API
  try {
    const response = await fetch(
      `${BASE_URL}/weather?q=${encodeURIComponent(city)}&units=metric&lang=zh_cn&appid=${API_KEY}`
    )
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || '获取天气数据失败')
    }
    return await response.json()
  } catch (error) {
    throw error
  }
}

// 获取5天预报
export async function getForecast(city) {
  if (API_KEY === 'YOUR_API_KEY_HERE') {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ ...mockForecastData, fromMock: true })
      }, 500)
    })
  }

  try {
    const response = await fetch(
      `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&units=metric&lang=zh_cn&appid=${API_KEY}`
    )
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || '获取预报数据失败')
    }
    return await response.json()
  } catch (error) {
    throw error
  }
}
