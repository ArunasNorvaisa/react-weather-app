import { useEffect, useRef, useState } from 'react';
import { errorMessage, isAbort } from '../lib/api';
import { getBrowserPosition, placeFromAddress, placeFromCoords, placeFromIp } from '../lib/location';
import { useStore } from '../store';
import type { Place } from '../types';

export default function useApp() {
  const { place, setPlace, setNotice } = useStore();
  const [fatalError, setFatalError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const latest = useRef<AbortController | null>(null);

  async function resolve(lookup: (signal: AbortSignal) => Promise<Place>, onResolved?: () => void) {
    latest.current?.abort();
    const controller = new AbortController();
    latest.current = controller;
    try {
      const next = await lookup(controller.signal);
      onResolved?.();
      setNotice(null);
      setPlace(next);
    } catch (error) {
      if (isAbort(error)) return;
      console.error(error);
      throw error;
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function detect() {
      const search = new URLSearchParams(window.location.search).get('search');
      if (search) return placeFromAddress(search, signal);

      let coords: GeolocationCoordinates;
      try {
        coords = await getBrowserPosition();
      } catch {
        // Denied, unavailable or timed out: fall back to a rough IP-based location.
        return placeFromIp(signal);
      }
      window.history.replaceState(null, '', window.location.pathname);
      return placeFromCoords(coords.latitude, coords.longitude, signal);
    }

    detect().then(
      (detected) => {
        if (!signal.aborted) setPlace(detected);
      },
      (error: unknown) => {
        if (signal.aborted) return;
        console.error(error);
        setFatalError(errorMessage(error));
      }
    );

    return () => controller.abort();
  }, [attempt, setPlace]);

  async function handleAddressSearch(address: string) {
    try {
      await resolve(
        (signal) => placeFromAddress(address, signal),
        () => {
          const url = new URL(window.location.href);
          url.search = new URLSearchParams({ search: address }).toString();
          window.history.pushState(null, '', url);
        }
      );
    } catch (error) {
      setNotice(errorMessage(error));
    }
  }

  async function handleMapClick(latitude: number, longitude: number) {
    try {
      await resolve(
        (signal) => placeFromCoords(latitude, longitude, signal),
        () => window.history.replaceState(null, '', window.location.pathname)
      );
    } catch (error) {
      setNotice(errorMessage(error));
    }
  }

  const retry = () => {
    setFatalError(null);
    setAttempt((n) => n + 1);
  };

  return { place, fatalError, retry, handleAddressSearch, handleMapClick };
}
