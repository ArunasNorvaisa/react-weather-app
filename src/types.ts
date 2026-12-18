/** A resolved geographic location. */
export interface Place {
  latitude: number;
  longitude: number;
  city: string;
  address: string;
}

export interface WeatherCondition {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export type Conditions = [WeatherCondition, ...WeatherCondition[]];

export interface CurrentWeather {
  dt: number;
  /** Absent in polar day / night. */
  sunrise?: number;
  sunset?: number;
  temp: number;  // Kelvin 
  weather: Conditions;
}

export interface HourlyWeather {
  dt: number;
  temp: number;
  pop: number;  // Probability of precipitation, 0..1
  weather: Conditions;
  rain?: { '1h': number };
  snow?: { '1h': number };
}

export interface DailyWeather {
  dt: number;
  summary: string;
  temp: { min: number; max: number };
  pop: number;
  weather: Conditions;
  rain?: number;
  snow?: number;
}

export interface OneCallResponse {
  timezone: string;
  current: CurrentWeather;
  hourly: HourlyWeather[];
  daily: [DailyWeather, ...DailyWeather[]];
}

export interface GeocodeResult {
  formatted_address: string;
  types?: string[];
  address_components: { long_name: string; short_name: string; types?: string[] }[];
  geometry: { location: { lat: number; lng: number } };
}

export interface GeocodeResponse {
  status: string;
  error_message?: string;
  results: GeocodeResult[];
}

// ipgeolocation.io v3 (coordinates come back as strings).
export interface IpGeoResponse {
  location?: { latitude: string; longitude: string; city?: string; country_name?: string };
}
