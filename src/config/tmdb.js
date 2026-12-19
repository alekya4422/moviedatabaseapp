const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';
const STORAGE_KEY = 'moviedb_tmdb_api_key';
const PLACEHOLDER_KEY = 'your_tmdb_api_key_here';

/**
 * Resolves the TMDB API key from localStorage override or Vite environment variable.
 * @returns {string} The trimmed TMDB v3 API key, or an empty string if unconfigured.
 */
export function getTmdbApiKey() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)?.trim();
    if (stored) {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted environments.
  }

  const envKey = (import.meta.env.VITE_TMDB_API_KEY || '').trim();
  if (envKey && envKey !== PLACEHOLDER_KEY) {
    return envKey;
  }

  return '';
}

/**
 * Persists a user-supplied TMDB API key in localStorage.
 * @param {string} apiKey
 */
export function setTmdbApiKey(apiKey) {
  try {
    const trimmed = apiKey.trim();
    if (trimmed) {
      window.localStorage.setItem(STORAGE_KEY, trimmed);
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Ignore storage access errors.
  }
}

/**
 * Builds a full TMDB image URL for a given path and size.
 * @param {string | null | undefined} path
 * @param {string} [size='w500']
 * @returns {string | null}
 */
export function getTmdbImageUrl(path, size = 'w500') {
  if (!path) {
    return null;
  }
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}

/**
 * Fetches JSON data from a TMDB v3 endpoint with standard query parameters.
 * @param {string} endpoint - Relative endpoint path (e.g. '/movie/popular').
 * @param {Record<string, string | number | undefined>} [params={}]
 * @returns {Promise<any>}
 */
export async function fetchFromTmdb(endpoint, params = {}) {
  const apiKey = getTmdbApiKey();
  if (!apiKey) {
    const error = new Error(
      'TMDB API key is missing. Add VITE_TMDB_API_KEY to .env or enter your key below.'
    );
    error.code = 'MISSING_API_KEY';
    throw error;
  }

  const searchParams = new URLSearchParams({
    api_key: apiKey,
    language: 'en-US',
  });

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.set(key, String(value));
    }
  });

  const url = `${TMDB_BASE_URL}${endpoint}?${searchParams.toString()}`;
  const response = await fetch(url);

  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;
    try {
      const payload = await response.json();
      if (payload?.status_message) {
        message = payload.status_message;
      }
    } catch {
      // Keep generic HTTP error message if response is not JSON.
    }
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  return response.json();
}

