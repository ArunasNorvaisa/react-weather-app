import { DATE_TIME_OPTIONS, formatTemp, getDate, iconName, iconUrl } from '../lib/format';
import type { OneCallResponse } from '../types';
import SunCycle from './SunCycle';

interface Props {
  data: OneCallResponse;
  inCelsius: boolean;
}

export default function WeatherNow({ data, inCelsius }: Props) {
  const { current, daily, timezone } = data;
  const [today] = daily;
  const [condition] = current.weather;
  const unit = inCelsius ? 'C' : 'F';
  const rainOrSnow = today.rain ? 'rain' : today.snow ? 'snow' : '';

  return (
    <div className="flex w-full flex-col items-center text-center">
      <SunCycle sunrise={current.sunrise} sunset={current.sunset} timeNow={current.dt} timezone={timezone}>
        {/* Sizes follow the arc's width (cqw), clamped to stay legible. */}
        <div className="text-[clamp(0.95rem,4.2cqw,1.6rem)] leading-tight">
          {formatTemp(today.temp.min, inCelsius)} / {formatTemp(today.temp.max, inCelsius)}&deg;{unit}
        </div>
        <div className="text-[clamp(0.95rem,4.2cqw,1.6rem)] leading-tight">{condition.main}</div>
        <div className="my-0.5 flex items-center gap-[2cqw] text-[clamp(1.6rem,6.5cqw,2.5rem)] leading-none">
          {formatTemp(current.temp, inCelsius)}&deg;{unit}
          <img src={iconUrl(condition.icon)} alt={iconName(condition.icon)} className="size-[1.2em]" />
        </div>
        {today.pop > 0 && (
          <div className="text-[clamp(0.95rem,4.2cqw,1.6rem)] leading-tight">
            {rainOrSnow} {Math.round(today.pop * 100)}%
          </div>
        )}
        <div className="text-[clamp(0.95rem,4.2cqw,1.6rem)] leading-tight">
          {getDate(current.dt, { ...DATE_TIME_OPTIONS.date.fullWithTime, timeZone: timezone })}
        </div>
      </SunCycle>
      <hr className="w-4/5 max-w-2xl border-white/80" />
      <div className="mt-2 max-w-prose text-xl">{today.summary}</div>
    </div>
  );
}
