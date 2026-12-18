import type { HourlyWeather } from '../types';
import DateSeparator from './DateSeparator';
import HourlyWeatherItem from './HourlyWeatherItem';

interface Props {
  items: HourlyWeather[];
  timezone: string;
  inCelsius: boolean;
}

export default function WeatherByTheHour({ items, timezone, inCelsius }: Props) {
  return (
    <div
      aria-label="Hourly forecast"
      className="flex [scrollbar-width:none] justify-between overflow-x-auto overflow-y-hidden bg-neutral-800 whitespace-nowrap text-white [&::-webkit-scrollbar]:hidden"
    >
      {items.map((item) => (
        <div key={item.dt} className="flex shrink-0">
          <DateSeparator unixTime={item.dt} timezone={timezone} />
          <HourlyWeatherItem item={item} timezone={timezone} inCelsius={inCelsius} />
        </div>
      ))}
    </div>
  );
}
