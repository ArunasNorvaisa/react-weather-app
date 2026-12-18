import type { OneCallResponse } from '../types';
import { ApiError, proxyGet } from './api';

const TTL_MS = 10 * 60 * 1000;
const FAILURE_TTL_MS = 2000;
const cache = new Map<string, { at: number; promise: Promise<OneCallResponse> }>();

/**
 * Returns a (cached) promise for React's `use()`. The promise identity must be stable
 * between renders, otherwise `use()` would suspend forever.
 */
export function loadWeather(latitude: number, longitude: number): Promise<OneCallResponse> {
  const key = `${latitude.toFixed(3)},${longitude.toFixed(3)}`;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.promise;

  const promise = proxyGet<OneCallResponse>('weatherproxy.php', { lat: latitude, lon: longitude }).then((data) => {
    if (!data.current || !data.daily?.length || !Array.isArray(data.hourly)) {
      throw new ApiError('Unexpected response from the weather service');
    }
    return data;
  });
  const entry = { at: Date.now(), promise };
  cache.set(key, entry);
  // A failed promise must stay cached briefly: `use()` re-reads the *same* promise on the render
  // that follows the rejection, and a fresh one would suspend (and fail) forever. Then drop it so
  // the next attempt refetches.
  promise.catch(() => {
    setTimeout(() => {
      if (cache.get(key) === entry) cache.delete(key);
    }, FAILURE_TTL_MS);
  });
  return promise;
}

// Forget a cached forecast, e.g. before "Try again".
export function evictWeather(latitude: number, longitude: number): void {
  cache.delete(`${latitude.toFixed(3)},${longitude.toFixed(3)}`);
}
