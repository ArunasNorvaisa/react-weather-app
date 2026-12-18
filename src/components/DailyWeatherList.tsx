import type { CSSProperties } from 'react';
import { DATE_TIME_OPTIONS, formatTemp, getDate, iconUrl } from '../lib/format';
import type { OneCallResponse } from '../types';

interface Props {
  data: OneCallResponse;
  inCelsius: boolean;
}

export default function DailyWeatherList({ data, inCelsius }: Props) {
  const dateOptions = { ...DATE_TIME_OPTIONS.date.shortWithWeekday, timeZone: data.timezone };
  const unit = inCelsius ? 'C' : 'F';
  const days = data.daily.slice(1);

  return (
    <div
      className="mx-auto grid w-full max-w-md grid-cols-1 gap-2 text-base min-[1100px]:max-w-7xl min-[1100px]:grid-cols-[repeat(var(--days),minmax(0,1fr))] xl:mx-0 xl:w-72 xl:max-w-none xl:shrink-0 xl:grid-cols-1"
      style={{ '--days': days.length } as CSSProperties}
    >
      {days.map((day) => {
        const [condition] = day.weather;
        return (
          <article
            key={day.dt}
            className="flex items-center gap-3 rounded-lg bg-black/30 px-3 py-2 text-left min-[1100px]:flex-col min-[1100px]:gap-0 min-[1100px]:px-2 min-[1100px]:text-center xl:flex-row xl:gap-3 xl:px-3 xl:text-left"
          >
            <img
              src={iconUrl(condition.icon)}
              alt=""
              className="size-10 min-[1100px]:order-2 min-[1100px]:my-1 min-[1100px]:size-9 xl:order-none xl:my-0 xl:size-10"
            />
            <div className="block min-[1100px]:contents xl:block">
              <div className="text-lg leading-tight min-[1100px]:order-1 xl:order-none">
                {getDate(day.dt, dateOptions)}
              </div>
              <div className="leading-tight min-[1100px]:order-3 xl:order-none">
                {formatTemp(day.temp.min, inCelsius)}&deg; / {formatTemp(day.temp.max, inCelsius)}&deg; {unit}
              </div>
              <div className="text-sm leading-tight text-white/80 min-[1100px]:order-4 xl:order-none">
                {condition.description}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
