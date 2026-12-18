import { describe, expect, it } from 'vitest';
import { formatTemp, getTime, iconName, kelvinsToCelsius, kelvinsToFahrenheit, DATE_TIME_OPTIONS } from './format';

describe('temperature conversion', () => {
  it('converts the freezing and boiling points of water', () => {
    expect(kelvinsToCelsius(273.15)).toBe(0);
    expect(kelvinsToCelsius(373.15)).toBe(100);
    expect(kelvinsToFahrenheit(273.15)).toBe(32);
    expect(kelvinsToFahrenheit(373.15)).toBe(212);
  });

  it('picks the unit', () => {
    expect(formatTemp(300, true)).toBe(27);
    expect(formatTemp(300, false)).toBe(80);
  });
});

describe('iconName', () => {
  it('maps known codes and falls back for unknown ones', () => {
    expect(iconName('10d')).toBe('rain');
    expect(iconName('99x')).toBe('clear-day');
  });
});

describe('getTime', () => {
  it('formats midnight as 00:00 in 24h mode, in the given time zone', () => {
    const midnightUtc = Date.UTC(2026, 0, 1) / 1e3;
    const options = { ...DATE_TIME_OPTIONS.time.noSeconds24hours, timeZone: 'UTC' };
    expect(getTime(midnightUtc, options)).toBe('00:00');
  });
});
