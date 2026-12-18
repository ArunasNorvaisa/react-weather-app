import type { HourlyWeather } from '../types';

const commonDate: Intl.DateTimeFormatOptions = { weekday: 'short', month: 'short', day: 'numeric' };
const commonTime: Intl.DateTimeFormatOptions = { hour: '2-digit', minute: '2-digit' };

export const DATE_TIME_OPTIONS = {
  date: {
    fullWithTime: { ...commonDate, ...commonTime, hour12: true },
    shortWithWeekday: commonDate,
    weekdayOnly: { weekday: 'long' }
  },
  time: {
    noSeconds24hours: { ...commonTime, hourCycle: 'h23' },
    noSeconds12hours: { ...commonTime, hour12: true }
  }
} satisfies Record<string, Record<string, Intl.DateTimeFormatOptions>>;

/** `time` is a Unix timestamp in seconds. */
export function getDate(time: number, options: Intl.DateTimeFormatOptions): string {
  return new Date(time * 1e3).toLocaleDateString('en', options);
}

export function getTime(time: number, options: Intl.DateTimeFormatOptions): string {
  return new Date(time * 1e3).toLocaleTimeString('en', options);
}

export const kelvinsToCelsius = (tempK: number): number => Math.round(tempK - 273.15);
export const kelvinsToFahrenheit = (tempK: number): number => Math.round(tempK * 1.8 - 459.67);

export function formatTemp(tempK: number, inCelsius: boolean): number {
  return inCelsius ? kelvinsToCelsius(tempK) : kelvinsToFahrenheit(tempK);
}

export const iconCodeToFile: Readonly<Record<string, string>> = {
  '01d': 'clear-day',
  '01n': 'clear-night',
  '02d': 'partly-cloudy-day',
  '02n': 'partly-cloudy-night',
  '03d': 'cloudy',
  '03n': 'cloudy',
  '04d': 'partly-cloudy-day',
  '04n': 'partly-cloudy-night',
  '09d': 'rain',
  '09n': 'rain',
  '10d': 'rain',
  '10n': 'rain',
  '11d': 'thunderstorm',
  '11n': 'thunderstorm',
  '13d': 'snow',
  '13n': 'snow',
  '50d': 'fog',
  '50n': 'fog'
};

export const iconName = (code: string): string => iconCodeToFile[code] ?? 'clear-day';

/** Path of a file in `public/`, correct even when the app is served from a sub-path. */
export const assetUrl = (path: string): string => `${import.meta.env.BASE_URL}${path}`;

export const iconUrl = (code: string): string => assetUrl(`images/icons/${iconName(code)}.svg`);

export function precipitationType(item: Pick<HourlyWeather, 'rain' | 'snow'>): 'rain' | 'snow' | null {
  if (item.rain) return 'rain';
  if (item.snow) return 'snow';
  return null;
}
