import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchFromTmdb } from '../../config/tmdb';

/**
 * Fetches full movie metadata and cast credits for a single movie ID in parallel.
 */
export const fetchMovieDetails = createAsyncThunk(
  'movieDetails/fetchMovieDetails',
  async (movieId, { rejectWithValue }) => {
    try {
      const [movie, credits] = await Promise.all([
        fetchFromTmdb(`/movie/${movieId}`),
        fetchFromTmdb(`/movie/${movieId}/credits`),
      ]);
      return {
        movieId: String(movieId),
        movie,
        cast: credits?.cast || [],
      };
    } catch (error) {
      return rejectWithValue({
        message: error.message || 'Failed to load movie details',
        code: error.code || null,
        status: error.status || null,
      });
    }
  }
);

const initialState = {
  currentMovieId: null,
  movie: null,
  cast: [],
  status: 'idle',
  error: null,
  errorCode: null,
};

const movieDetailsSlice = createSlice({
  name: 'movieDetails',
  initialState,
  reducers: {
    resetMovieDetails() {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovieDetails.pending, (state, action) => {
        state.status = 'loading';
        state.currentMovieId = String(action.meta.arg);
        state.movie = null;
        state.cast = [];
        state.error = null;
        state.errorCode = null;
      })
      .addCase(fetchMovieDetails.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.currentMovieId = action.payload.movieId;
        state.movie = action.payload.movie;
        state.cast = action.payload.cast;
        state.error = null;
        state.errorCode = null;
      })
      .addCase(fetchMovieDetails.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload?.message || 'Unable to load movie details.';
        state.errorCode = action.payload?.code || null;
      });
  },
});

export const { resetMovieDetails } = movieDetailsSlice.actions;
export default movieDetailsSlice.reducer;

