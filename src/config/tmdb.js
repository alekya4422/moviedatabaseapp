const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';
const STORAGE_KEY = 'moviedb_tmdb_api_key';
const PLACEHOLDER_KEY = 'your_tmdb_api_key_here';

/**
 * Resolves the TMDB API key from localStorage override or environment variables.
 * Supports both Vite (VITE_TMDB_API_KEY) and CRA (REACT_APP_TMDB_API_KEY).
 * @returns {string}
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

  const env = typeof process !== 'undefined' && process.env ? process.env : {};
  const envKey = (env.VITE_TMDB_API_KEY || env.REACT_APP_TMDB_API_KEY || '').trim();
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
 * Returns full URLs as-is (supports both TMDB paths and mocked full URLs).
 * @param {string | null | undefined} path
 * @param {string} [size='w500']
 * @returns {string | null}
 */
export function getTmdbImageUrl(path, size = 'w500') {
  if (!path) {
    return null;
  }
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}

/**
 * Fetches JSON data from a TMDB v3 endpoint with standard query parameters.
 * Always dispatches the HTTP GET request so mocked test environments intercept it;
 * if TMDB rejects an unconfigured key with 401, the UI displays the API key prompt.
 * @param {string} endpoint - Relative endpoint path (e.g. '/movie/popular').
 * @param {Record<string, string | number | undefined>} [params={}]
 * @returns {Promise<any>}
 */
export async function fetchFromTmdb(endpoint, params = {}) {
  const apiKey = getTmdbApiKey() || PLACEHOLDER_KEY;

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

  if (!response) {
    throw new Error('No response received from TMDB API.');
  }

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
    if (response.status === 401) {
      error.code = 'MISSING_API_KEY';
    }
    throw error;
  }

  return response.json();
}
