import { AdvancedMarker, APIProvider, Map, useMap } from '@vis.gl/react-google-maps';
import { useEffect } from 'react';
import type { Place } from '../types';

interface Props {
  place: Place;
  onMapClick: (latitude: number, longitude: number) => void;
}

const API_KEY = import.meta.env.VITE_API_KEY_GOOGLE_MAPS ?? '';

function Recenter({ place }: { place: Place }) {
  const map = useMap();
  useEffect(() => {
    map?.panTo({ lat: place.latitude, lng: place.longitude });
  }, [map, place.latitude, place.longitude]);
  return null;
}

export default function MapView({ place, onMapClick }: Props) {
  const position = { lat: place.latitude, lng: place.longitude };

  return (
    <div className="h-screen w-full">
      <APIProvider apiKey={API_KEY}>
        <Map
          defaultCenter={position}
          defaultZoom={9}
          // Advanced markers need a map ID; this is Google's built-in demo ID. Use your own to style the map.
          mapId="DEMO_MAP_ID"
          onClick={(event) => {
            const { latLng } = event.detail;
            if (latLng) onMapClick(latLng.lat, latLng.lng);
          }}
        >
          <AdvancedMarker position={position} title={place.address}>
            <Pin />
          </AdvancedMarker>
          <Recenter place={place} />
        </Map>
      </APIProvider>
    </div>
  );
}

function Pin() {
  return (
    <div className="relative size-7.5">
      <div className="absolute inset-0 -rotate-45 animate-pin-drop rounded-[50%_50%_50%_0] bg-[#b15555] after:absolute after:top-2 after:left-2 after:size-3.5 after:rounded-full after:bg-[#302558] after:content-['']" />
      <div className="absolute top-full left-1/2 -mt-1 size-3.5 [transform:translateX(-50%)_rotateX(55deg)] rounded-full bg-black/20 after:absolute after:-inset-3 after:animate-pulse-ring after:rounded-full after:opacity-0 after:shadow-[0_0_1px_2px_#b15555] after:content-['']" />
    </div>
  );
}
