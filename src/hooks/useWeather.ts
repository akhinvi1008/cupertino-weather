import { useEffect, useState } from 'react'

const CUPERTINO = { lat: 37.323, lon: -122.0322 }

const API_URL =
  `https://api.open-meteo.com/v1/forecast?` +
  `latitude=${CUPERTINO.lat}&longitude=${CUPERTINO.lon}` +
  `&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m` +
  `&daily=temperature_2m_max,temperature_2m_min` +
  `&timezone=America/Los_Angeles` +
  `&temperature_unit=fahrenheit&wind_speed_unit=mph`

export interface WeatherData {
  current: {
    temperature_2m: number
    relative_humidity_2m: number
    weather_code: number
    wind_speed_10m: number
  }
  daily: {
    temperature_2m_max: number[]
    temperature_2m_min: number[]
  }
}

export function useWeather() {
  const [data, setData] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch weather')
        return res.json()
      })
      .then(setData)
      .catch(() => setError('Could not load weather data'))
      .finally(() => setLoading(false))
  }, [])

  return { data, loading, error }
}
