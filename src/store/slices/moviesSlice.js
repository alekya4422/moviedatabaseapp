import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchFromTmdb } from '../../config/tmdb';

const CATEGORY_ENDPOINTS = {
  popular: '/movie/popular',
  topRated: '/movie/top_rated',
  upcoming: '/movie/upcoming',
  search: '/search/movie',
};

const MAX_TMDB_PAGES = 500;

const createListState = (extra = {}) => ({
  items: [],
  page: 1,
  totalPages: 1,
  totalResults: 0,
  status: 'idle',
  error: null,
  errorCode: null,
  ...extra,
});

/**
 * Fetches a paginated list of movies for popular, topRated, upcoming, or search.
 */
export const fetchMoviesByCategory = createAsyncThunk(
  'movies/fetchByCategory',
  async ({ category, page = 1, query = '' }, { rejectWithValue }) => {
    const endpoint = CATEGORY_ENDPOINTS[category];
    if (!endpoint) {
      return rejectWithValue({ message: `Unknown movie category: ${category}` });
    }

    if (category === 'search' && !query.trim()) {
      return {
        category,
        query: '',
        results: [],
        page: 1,
        total_pages: 1,
        total_results: 0,
      };
    }

    try {
      const data = await fetchFromTmdb(endpoint, {
        query: category === 'search' ? query.trim() : undefined,
        page,
      });
      return {
        category,
        query: query.trim(),
        ...data,
      };
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'Failed to fetch movies',
        code: error.code || null,
        status: error.status || null,
      });
    }
  }
);

const initialState = {
  lists: {
    popular: createListState(),
    topRated: createListState(),
    upcoming: createListState(),
    search: createListState({ query: '' }),
  },
};

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    clearSearchResults(state) {
      state.lists.search = createListState({ query: '' });
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMoviesByCategory.pending, (state, action) => {
        const { category, query = '' } = action.meta.arg;
        const list = state.lists[category];
        if (!list) return;
        list.status = 'loading';
        list.error = null;
        list.errorCode = null;
        if (category === 'search') {
          list.query = query.trim();
        }
      })
      .addCase(fetchMoviesByCategory.fulfilled, (state, action) => {
        const { category, results, page, total_pages, total_results, query } = action.payload;
        const list = state.lists[category];
        if (!list) return;
        list.status = 'succeeded';
        list.items = results || [];
        list.page = page || 1;
        list.totalPages = total_pages
          ? Math.min(Math.max(total_pages, 1), MAX_TMDB_PAGES)
          : MAX_TMDB_PAGES;
        list.totalResults = total_results || 0;
        list.error = null;
        list.errorCode = null;
        if (category === 'search') {
          list.query = query || '';
        }
      })
      .addCase(fetchMoviesByCategory.rejected, (state, action) => {
        const { category } = action.meta.arg;
        const list = state.lists[category];
        if (!list) return;
        list.status = 'failed';
        list.error = action.payload?.message || 'Unable to load movies.';
        list.errorCode = action.payload?.code || null;
      });
  },
});

export const { clearSearchResults } = moviesSlice.actions;
export default moviesSlice.reducer;

