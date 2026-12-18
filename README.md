# React Weather App

Shows the weather for your current location (browser geolocation → IP fallback), hourly for 48 h and daily for 3 days. Search for an address or click the map to look elsewhere.

**Stack:** React 19 (+ React Compiler) · TypeScript 6 · Vite 8 · Tailwind CSS 4 · `@vis.gl/react-google-maps` · ESLint 10 (flat config) · Prettier · Vitest

## Getting started

```sh
npm install
cp .env.example .env      # then fill it in
npm run dev
```

| Script              | What it does                           |
| ------------------- | -------------------------------------- |
| `npm run dev`       | Dev server                             |
| `npm run build`     | Typecheck, then production build       |
| `npm run typecheck` | `tsc --noEmit`                         |
| `npm run lint`      | ESLint                                 |
| `npm run format`    | Prettier (also sorts Tailwind classes) |
| `npm test`          | Vitest                                 |

## Configuration

| Variable                   | Purpose                                                                    |
| -------------------------- | -------------------------------------------------------------------------- |
| `VITE_API_KEY_GOOGLE_MAPS` | Browser key for the map. Restrict it by HTTP referrer.                     |
| `VITE_PROXY_BASE_URL`      | Where the PHP proxy lives. Defaults to `https://reactweatherapp.com/proxy` |
| `VITE_HTML_TITLE`          | Page title                                                                 |

Anything prefixed `VITE_` is embedded in the public bundle. Secret keys (OpenWeather, Google Geocoding, ipgeolocation.io) belong **only** in the proxy's `env.json`.

## The proxy (`public/proxy`)

Small PHP scripts that add the secret keys server-side. Copy `env.example.json` to `env.json` and fill it in.

> ⚠️ Vite copies everything in `public/` into `dist/`, so `public/proxy/env.json` ends up in the build output. Don't upload it with the front-end: keep `env.json` on the server outside the web root and change the path at the top of each PHP file.

The weather proxy calls **One Call API 3.0** (2.5 has been retired). It needs an OpenWeather "One Call by Call" subscription (free tier available).

## Project layout

```
src/
  components/   UI (Tailwind utility classes only, no CSS files besides index.css)
  hooks/useApp  initial location detection, address search, map click
  lib/          api (fetch wrapper), location (geocoding), weather (cache for use()), format (+tests)
  store.ts      context + useStore;  StoreProvider.tsx holds the state
  index.css     Tailwind import, theme (fonts, keyframes)
```
