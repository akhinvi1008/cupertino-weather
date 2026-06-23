import { useWeather } from '../hooks/useWeather'
import { weatherLabel } from '../lib/weatherCodes'

function formatTemp(value: number) {
  return `${Math.round(value)}°`
}

const containerClass =
  'w-fit max-w-[94vw] mx-auto text-center space-y-[clamp(3rem,12vmin,10rem)]'

export default function WeatherCard() {
  const { data, loading, error } = useWeather()

  if (loading) {
    return (
      <div className={`${containerClass} animate-pulse`}>
        <div className="h-[clamp(0.75rem,1.5vmin,1rem)] w-[clamp(8rem,30vw,16rem)] bg-neutral-200 rounded" />
        <div className="h-[clamp(5rem,22vmin,15rem)] w-[clamp(10rem,40vw,20rem)] bg-neutral-200 rounded" />
        <div className="h-[clamp(1.25rem,3.5vmin,2.25rem)] w-[clamp(6rem,20vw,12rem)] bg-neutral-200 rounded" />
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className={`${containerClass} text-center`}>
        <p className="text-[clamp(1rem,2.5vmin,1.5rem)] text-neutral-500">
          {error ?? 'Something went wrong'}
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="text-[clamp(0.875rem,2vmin,1.125rem)] tracking-wide uppercase text-neutral-900 border border-neutral-900 px-[clamp(1.5rem,4vw,2.5rem)] py-[clamp(0.5rem,1.5vmin,0.875rem)] hover:bg-neutral-900 hover:text-white transition-colors"
        >
          Retry
        </button>
      </div>
    )
  }

  const { current, daily } = data
  const condition = weatherLabel(current.weather_code)
  const high = daily.temperature_2m_max[0]
  const low = daily.temperature_2m_min[0]

  return (
    <div className={containerClass}>
      <header>
        <p className="text-[clamp(0.875rem,2vmin,1.5rem)] tracking-[0.25em] uppercase text-neutral-400">
          Cupertino, California
        </p>
      </header>

      <div className="space-y-[clamp(0.5rem,2vmin,1.25rem)]">
        <p className="text-[clamp(6rem,28vmin,22rem)] leading-none font-extralight tabular-nums tracking-tighter text-neutral-900">
          {formatTemp(current.temperature_2m)}
        </p>
        <p className="text-[clamp(1.5rem,5vmin,3.5rem)] text-neutral-500">{condition}</p>
      </div>

      <div className="flex flex-wrap justify-center gap-x-[clamp(2rem,12vw,10rem)] gap-y-[clamp(1.5rem,4vmin,3rem)] text-[clamp(1.125rem,2.8vmin,2rem)] text-neutral-400 border-t border-neutral-200 pt-[clamp(2.5rem,6vmin,5rem)]">
        <div>
          <span className="block text-[clamp(0.625rem,1.3vmin,0.875rem)] uppercase tracking-widest mb-1">
            High
          </span>
          <span className="text-neutral-900 tabular-nums">{formatTemp(high)}</span>
        </div>
        <div>
          <span className="block text-[clamp(0.625rem,1.3vmin,0.875rem)] uppercase tracking-widest mb-1">
            Low
          </span>
          <span className="text-neutral-900 tabular-nums">{formatTemp(low)}</span>
        </div>
        <div>
          <span className="block text-[clamp(0.625rem,1.3vmin,0.875rem)] uppercase tracking-widest mb-1">
            Wind
          </span>
          <span className="text-neutral-900 tabular-nums">
            {Math.round(current.wind_speed_10m)} mph
          </span>
        </div>
        <div>
          <span className="block text-[clamp(0.625rem,1.3vmin,0.875rem)] uppercase tracking-widest mb-1">
            Humidity
          </span>
          <span className="text-neutral-900 tabular-nums">
            {current.relative_humidity_2m}%
          </span>
        </div>
      </div>
    </div>
  )
}
