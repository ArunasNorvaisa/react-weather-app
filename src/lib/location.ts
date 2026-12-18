import type { GeocodeResponse, GeocodeResult, IpGeoResponse, Place } from '../types';
import { ApiError, proxyGet } from './api';

export const NOTHING_HERE = "There's nothing here, please check where you click";

function assertGeocodeOk(response: GeocodeResponse): void {
  // Google answers HTTP 200 even for failures; ZERO_RESULTS is a legitimate answer.
  if (response.status !== 'OK' && response.status !== 'ZERO_RESULTS') {
    throw new ApiError(response.error_message ?? `Geocoding failed: ${response.status}`);
  }
}

const PLACE_TYPES = [
  'locality',
  'postal_town',
  'administrative_area_level_3',
  'administrative_area_level_2',
  'administrative_area_level_1',
  'country'
];

// Google's "plus code" results (e.g. `89FJ54MP+F9`) are not human-friendly.
const isPlusCode = (result: GeocodeResult): boolean => result.types?.includes('plus_code') ?? false;

// Best human-readable name for a reverse-geocoding response: the city, else the nearest named area.
export function pickPlace(results: GeocodeResult[]): { city: string; address: string } | null {
  const readable = results.filter((r) => !isPlusCode(r));
  const [first] = readable.length ? readable : results;
  if (!first) return null;

  for (const type of PLACE_TYPES) {
    for (const result of readable) {
      const part = result.address_components.find((c) => c.types?.includes(type));
      if (part) return { city: part.long_name, address: first.formatted_address };
    }
  }
  // Responses without type info: index 2 is usually the city; sparse ones (the Baltic Sea) have 1-2 parts.
  const parts = first.address_components;
  const part = parts.length > 2 ? parts[2] : parts[0];
  return { city: part?.short_name ?? first.formatted_address, address: first.formatted_address };
}

export async function placeFromCoords(latitude: number, longitude: number, signal?: AbortSignal): Promise<Place> {
  const response = await proxyGet<GeocodeResponse>('geocodingproxy.php', { lat: latitude, lng: longitude }, signal);
  assertGeocodeOk(response);

  // No Google address at all (the Pacific Ocean, say).
  const picked = pickPlace(response.results) ?? { city: NOTHING_HERE, address: NOTHING_HERE };
  return { latitude, longitude, ...picked };
}

export async function placeFromAddress(address: string, signal?: AbortSignal): Promise<Place> {
  const response = await proxyGet<GeocodeResponse>('geocodingproxy.php', { address }, signal);
  assertGeocodeOk(response);

  const [result] = response.results;
  if (!result) throw new ApiError(`No place found for “${address}”`);

  const { lat, lng } = result.geometry.location;
  return { latitude: lat, longitude: lng, city: result.formatted_address, address: result.formatted_address };
}

// Rough location from the visitor's IP. Used when browser geolocation is unavailable or denied.
export async function placeFromIp(signal?: AbortSignal): Promise<Place> {
  const { location } = await proxyGet<IpGeoResponse>('ipgeocodingproxy.php', {}, signal);
  const latitude = Number(location?.latitude);
  const longitude = Number(location?.longitude);
  if (!location || Number.isNaN(latitude) || Number.isNaN(longitude)) {
    throw new ApiError('Could not determine your location');
  }

  const label = [location.city, location.country_name].filter(Boolean).join(', ') || 'Your location';
  return { latitude, longitude, city: location.city || label, address: label };
}

export function getBrowserPosition(): Promise<GeolocationCoordinates> {
  return new Promise((resolve, reject) => {
    if (!('geolocation' in navigator)) {
      reject(new Error('Geolocation is not supported'));
      return;
    }
    navigator.geolocation.getCurrentPosition((position) => resolve(position.coords), reject, {
      timeout: 6000,
      enableHighAccuracy: false
    });
  });
}
