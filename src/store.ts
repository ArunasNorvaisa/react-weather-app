import { createContext, use } from 'react';
import type { Place } from './types';

export interface Store {
  place: Place | null;
  setPlace: (place: Place) => void;
  inCelsius: boolean; // Temperature unit: Celsius when true.
  toggleUnit: () => void;
  notice: string | null;  // Transient, dismissible problem (e.g. a failed search) that doesn't block the app.
  setNotice: (notice: string | null) => void;
}

export const StoreContext = createContext<Store | null>(null);

export function useStore(): Store {
  const store = use(StoreContext);
  if (!store) throw new Error('useStore must be used within <StoreProvider>');
  return store;
}
