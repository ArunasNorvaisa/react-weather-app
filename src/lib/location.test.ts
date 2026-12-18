import { describe, expect, it } from 'vitest';
import type { GeocodeResult } from '../types';
import { pickPlace } from './location';

const geometry = { location: { lat: 0, lng: 0 } };

describe('pickPlace', () => {
  it('skips plus codes and picks the locality', () => {
    const results: GeocodeResult[] = [
      { formatted_address: '89FJ54MP+F9', types: ['plus_code'], address_components: [], geometry },
      {
        formatted_address: 'Gedimino pr. 9, Vilnius',
        types: ['street_address'],
        address_components: [
          { long_name: '9', short_name: '9', types: ['street_number'] },
          { long_name: 'Vilnius', short_name: 'Vilnius', types: ['locality', 'political'] }
        ],
        geometry
      }
    ];
    expect(pickPlace(results)).toEqual({ city: 'Vilnius', address: 'Gedimino pr. 9, Vilnius' });
  });

  it('falls back to a region when there is no locality', () => {
    const results: GeocodeResult[] = [
      {
        formatted_address: 'Baltic Sea',
        address_components: [{ long_name: 'Baltic Sea', short_name: 'Baltic Sea' }],
        geometry
      }
    ];
    expect(pickPlace(results)?.city).toBe('Baltic Sea');
  });

  it('returns null for no results', () => {
    expect(pickPlace([])).toBeNull();
  });
});
