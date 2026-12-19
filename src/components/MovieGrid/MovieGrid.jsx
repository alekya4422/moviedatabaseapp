import MovieCard from '../MovieCard/MovieCard';
import ApiKeyPrompt from '../ApiKeyPrompt/ApiKeyPrompt';
import './MovieGrid.css';

const SKELETON_COUNT = 12;

export default function MovieGrid({
  movies,
  status,
  error,
  errorCode,
  emptyMessage = 'No movies found.',
  onRetry,
}) {
  if (status === 'loading') {
    return (
      <div className="movie-grid" aria-busy="true" aria-label="Loading movies">
        {Array.from({ length: SKELETON_COUNT }).map((_, index) => (
          <div key={index} className="movie-card-skeleton">
            <div className="movie-card-skeleton__poster" />
            <div className="movie-card-skeleton__line movie-card-skeleton__line--lg" />
            <div className="movie-card-skeleton__line movie-card-skeleton__line--sm" />
            <div className="movie-card-skeleton__btn" />
          </div>
        ))}
      </div>
    );
  }

  if (status === 'failed') {
    const isAuthIssue = errorCode === 'MISSING_API_KEY' || /api key/i.test(error || '');
    if (isAuthIssue) {
      return <ApiKeyPrompt message={error} onRetry={onRetry} />;
    }

    return (
      <div className="state-box state-box--error" role="alert">
        <h2>Something went wrong</h2>
        <p>{error || 'Unable to load movies right now.'}</p>
        {onRetry && (
          <button type="button" className="state-box__btn" onClick={onRetry}>
            Try Again
          </button>
        )}
      </div>
    );
  }

  if (status === 'succeeded' && (!movies || movies.length === 0)) {
    return (
      <div className="state-box">
        <h2>No Results</h2>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

