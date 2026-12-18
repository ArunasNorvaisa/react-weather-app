import { Suspense, use } from 'react';
import { errorMessage } from '../lib/api';
import { evictWeather, loadWeather } from '../lib/weather';
import { useStore } from '../store';
import type { Place } from '../types';
import DailyWeatherList from './DailyWeatherList';
import ErrorBoundary from './ErrorBoundary';
import ErrorMessage from './ErrorMessage';
import Spinner from './Spinner';
import WeatherByTheHour from './WeatherByTheHour';
import WeatherNow from './WeatherNow';

export default function Weather({ place }: { place: Place }) {
  return (
    <ErrorBoundary
      resetKeys={[place.latitude, place.longitude]}
      fallback={(error, reset) => (
        <ErrorMessage
          message={errorMessage(error)}
          onRetry={() => {
            evictWeather(place.latitude, place.longitude);
            reset();
          }}
        />
      )}
    >
      <Suspense fallback={<Spinner className="min-h-[50vh] bg-neutral-700" />}>
        <WeatherContent place={place} />
      </Suspense>
    </ErrorBoundary>
  );
}

function WeatherContent({ place }: { place: Place }) {
  const data = use(loadWeather(place.latitude, place.longitude));
  const { inCelsius, toggleUnit } = useStore();

  return (
    <div>
      <WeatherByTheHour items={data.hourly} timezone={data.timezone} inCelsius={inCelsius} />
      <section
        aria-label={`Weather in ${place.city}`}
        className="relative flex min-h-[91vh] flex-col items-center justify-evenly gap-8 bg-neutral-900/70 bg-[url(https://picsum.photos/720/405)] bg-cover bg-center p-2.5 pt-16 text-white bg-blend-darken max-sm:bg-[linear-gradient(280deg,#0400ff_0%,#1e517d_100%)] sm:pr-5 sm:pl-[50px] xl:flex-row xl:bg-[url(https://picsum.photos/1600/1200)] xl:px-2.5 xl:pt-2.5"
      >
        <button
          type="button"
          onClick={toggleUnit}
          className="absolute top-4 left-4 cursor-pointer rounded-md border-2 border-white px-2 py-0.5 text-lg transition-colors hover:bg-white hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white max-sm:right-4 max-sm:left-auto"
        >
          Switch to &deg;{inCelsius ? 'F' : 'C'}
        </button>
        <div className="flex w-full flex-col items-center xl:flex-1 xl:pb-[18.5rem]">
          <h1 className="mt-[9vw] mb-[12vw] ml-[1vw] self-start text-[55px] xl:mt-[4vw] xl:mb-[max(1rem,calc(18.7vw-224px))] xl:ml-[3vw] xl:text-[66px]">
            {place.city}
          </h1>
          <WeatherNow data={data} inCelsius={inCelsius} />
        </div>
        <DailyWeatherList data={data} inCelsius={inCelsius} />
      </section>
    </div>
  );
}
