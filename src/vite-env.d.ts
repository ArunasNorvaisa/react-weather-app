/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Google Maps JavaScript API key (browser key). */
  readonly VITE_API_KEY_GOOGLE_MAPS?: string;
  /** Base URL of the PHP proxy that holds the secret keys. Defaults to the public demo proxy. */
  readonly VITE_PROXY_BASE_URL?: string;
  readonly VITE_HTML_TITLE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
