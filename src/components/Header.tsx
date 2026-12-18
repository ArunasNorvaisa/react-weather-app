import { useFormStatus } from 'react-dom';
import { assetUrl } from '../lib/format';
import type { Place } from '../types';

interface Props {
  place: Place;
  onSearch: (address: string) => Promise<void>;
}

function SearchButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      aria-label="Search"
      className="absolute top-1/2 left-5 -translate-y-1/2 cursor-pointer disabled:animate-pulse disabled:cursor-wait"
    >
      <img src={assetUrl('images/icons/search.svg')} alt="" className="size-6" />
    </button>
  );
}

export default function Header({ place, onSearch }: Props) {
  async function search(formData: FormData) {
    const address = String(formData.get('address') ?? '').trim();
    if (address) await onSearch(address);
  }

  return (
    <header className="sticky top-0 z-10 flex flex-wrap items-center justify-evenly bg-neutral-800 px-2 py-1 text-lg text-white">
      <div className="p-2">Latitude: {place.latitude.toFixed(4)}</div>
      <div className="p-2">Longitude: {place.longitude.toFixed(4)}</div>
      <div className="p-2">Address: {place.address}</div>
      <form action={search} aria-label="Search by address" className="relative p-2">
        <input
          type="search"
          name="address"
          required
          autoComplete="off"
          placeholder={place.city}
          aria-label="Enter address to search"
          className="w-72 max-w-full rounded-full border-none bg-white py-2.5 pr-3 pl-11 font-condensed text-base text-neutral-700 placeholder:text-neutral-500"
        />
        <SearchButton />
      </form>
    </header>
  );
}
