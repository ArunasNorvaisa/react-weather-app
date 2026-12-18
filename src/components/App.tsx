import useApp from '../hooks/useApp';
import { useStore } from '../store';
import ErrorMessage from './ErrorMessage';
import Header from './Header';
import MapView from './MapView';
import Spinner from './Spinner';
import Weather from './Weather';

export default function App() {
  const { place, fatalError, retry, handleAddressSearch, handleMapClick } = useApp();
  const { notice, setNotice } = useStore();

  if (fatalError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-neutral-700">
        <ErrorMessage message={fatalError} onRetry={retry} />
      </div>
    );
  }

  if (!place) return <Spinner className="h-screen bg-neutral-700" />;

  return (
    <>
      <Header place={place} onSearch={handleAddressSearch} />
      {notice && (
        <div role="alert" className="flex items-center justify-between gap-4 bg-red-700 px-4 py-2 text-lg text-white">
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Dismiss"
            className="px-2 text-2xl leading-none"
          >
            &times;
          </button>
        </div>
      )}
      <Weather place={place} />
      <MapView place={place} onMapClick={handleMapClick} />
    </>
  );
}
