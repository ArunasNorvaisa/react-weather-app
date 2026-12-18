import { startTransition, useCallback, useState, type ReactNode } from 'react';
import { StoreContext } from '../store';
import type { Place } from '../types';

const UNIT_KEY = 'orai:celsius';

function readUnit(): boolean {
  try {
    return localStorage.getItem(UNIT_KEY) !== 'false';
  } catch {
    return true;
  }
}

export default function StoreProvider({ children }: { children: ReactNode }) {
  const [place, setPlaceState] = useState<Place | null>(null);
  const [inCelsius, setInCelsius] = useState(readUnit);
  const [notice, setNotice] = useState<string | null>(null);

  const setPlace = useCallback((next: Place) => startTransition(() => setPlaceState(next)), []);

  const toggleUnit = () => {
    const next = !inCelsius;
    setInCelsius(next);
    try {
      localStorage.setItem(UNIT_KEY, String(next));
    } catch {
      /* storage unavailable (private mode); the choice just won't persist */
    }
  };

  return <StoreContext value={{ place, setPlace, inCelsius, toggleUnit, notice, setNotice }}>{children}</StoreContext>;
}
