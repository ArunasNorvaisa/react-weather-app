import { DATE_TIME_OPTIONS, formatTemp, getTime, iconName, iconUrl, precipitationType } from '../lib/format';
import type { HourlyWeather } from '../types';

interface Props {
  item: HourlyWeather;
  timezone: string;
  inCelsius: boolean;
}

export default function HourlyWeatherItem({ item, timezone, inCelsius }: Props) {
  const [condition] = item.weather;
  const precipitation = item.pop > 0 ? `${precipitationType(item) ?? ''} ${Math.round(item.pop * 100)}%`.trim() : null;

  return (
    <div className="shrink-0 pt-[3px] pr-2.5 pb-[3px] pl-[5px] text-left text-[10.66px] leading-[normal]">
      <div>{getTime(item.dt, { ...DATE_TIME_OPTIONS.time.noSeconds24hours, timeZone: timezone })}</div>
      <img
        src={iconUrl(condition.icon)}
        alt={condition.description || iconName(condition.icon)}
        className="mt-1 mb-[5px] w-[27px]"
      />
      <div>
        {formatTemp(item.temp, inCelsius)}&deg;{inCelsius ? 'C' : 'F'}
      </div>
      {precipitation && <div>{precipitation}</div>}
    </div>
  );
}
