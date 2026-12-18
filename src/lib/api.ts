export class ApiError extends Error {
  override name = 'ApiError';
}

const PROXY_BASE = (import.meta.env.VITE_PROXY_BASE_URL || 'https://YOUR_DOMAIN_NAME.com/proxy').replace(/\/$/, '');

/** GET a JSON document from one of the PHP proxy scripts in `public/proxy`. */
export async function proxyGet<T>(
  script: string,
  params: Record<string, string | number> = {},
  signal?: AbortSignal
): Promise<T> {
  const url = new URL(`${PROXY_BASE}/${script}`, window.location.origin);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, String(value));

  const response = await fetch(url, { signal });
  if (!response.ok) throw new ApiError(`Request failed with status ${response.status}`);

  const body: unknown = await response.json();
  // The proxies answer `200 {"error": "..."}` when the upstream call fails.
  if (typeof body === 'object' && body !== null && 'error' in body && body.error) {
    throw new ApiError(String(body.error));
  }
  return body as T;
}

export function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Something went wrong';
}

export const isAbort = (error: unknown): boolean => error instanceof DOMException && error.name === 'AbortError';
