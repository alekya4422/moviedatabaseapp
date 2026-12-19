import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchMovieDetails } from '../store/slices/movieDetailsSlice';
import { getTmdbImageUrl } from '../config/tmdb';
import CastCard from '../components/CastCard/CastCard';
import ApiKeyPrompt from '../components/ApiKeyPrompt/ApiKeyPrompt';
import './MovieDetailsPage.css';

function formatRuntime(minutes) {
  if (!minutes || minutes <= 0) return 'N/A';
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
}

function formatReleaseDate(dateString) {
  if (!dateString) return 'TBA';
  const parsed = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function MovieDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { movie, cast, status, error, errorCode } = useSelector((state) => state.movieDetails);

  const loadDetails = useCallback(() => {
    if (id) {
      dispatch(fetchMovieDetails(id));
    }
  }, [dispatch, id]);

  useEffect(() => {
    loadDetails();
    if (
      typeof window !== 'undefined' &&
      typeof window.scrollTo === 'function' &&
      !navigator.userAgent?.includes('jsdom')
    ) {
      try {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch {
        // Ignore scrollTo errors in restricted environments.
      }
    }
  }, [loadDetails]);

  if (status === 'loading' || status === 'idle') {
    return (
      <section className="details-loading" aria-busy="true" aria-label="Loading movie details">
        <div className="details-loading__hero">
          <div className="details-loading__poster" />
          <div className="details-loading__info">
            <div className="details-loading__line details-loading__line--title" />
            <div className="details-loading__line details-loading__line--meta" />
            <div className="details-loading__line" />
            <div className="details-loading__line" />
            <div className="details-loading__line details-loading__line--short" />
          </div>
        </div>
      </section>
    );
  }

  if (status === 'failed') {
    const isAuthIssue = errorCode === 'MISSING_API_KEY' || /api key/i.test(error || '');
    if (isAuthIssue) {
      return <ApiKeyPrompt message={error} onRetry={loadDetails} />;
    }

    return (
      <div className="state-box state-box--error" role="alert">
        <h2>Could not load movie details</h2>
        <p>{error || 'Please try again later.'}</p>
        <div className="details-error-actions">
          <button type="button" className="state-box__btn" onClick={loadDetails}>
            Try Again
          </button>
          <button
            type="button"
            className="state-box__btn state-box__btn--secondary"
            onClick={() => navigate(-1)}
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!movie) return null;

  const posterUrl = getTmdbImageUrl(movie.poster_path, 'w500');
  const backdropUrl = getTmdbImageUrl(movie.backdrop_path, 'w1280');
  const rating =
    typeof movie.vote_average === 'number' && movie.vote_average > 0
      ? movie.vote_average.toFixed(1)
      : 'NR';

  return (
    <div className="movie-details-page">
      <button type="button" className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      {/* Section 1: Movie Details */}
      <section className="movie-details-hero" aria-labelledby="movie-title">
        {backdropUrl && (
          <div
            className="movie-details-hero__backdrop"
            style={{ backgroundImage: `url(${backdropUrl})` }}
            aria-hidden="true"
          />
        )}
        <div className="movie-details-hero__content">
          <div className="movie-details-hero__poster-wrap">
            {posterUrl ? (
              <img
                src={posterUrl}
                alt={movie.title}
                className="movie-details-hero__poster"
              />
            ) : (
              <div className="movie-details-hero__poster-fallback">No Poster</div>
            )}
          </div>

          <div className="movie-details-hero__info">
            <h1 id="movie-title" className="movie-details-hero__title">
              {movie.title}
            </h1>
            {movie.tagline && (
              <p className="movie-details-hero__tagline">“{movie.tagline}”</p>
            )}

            <div className="movie-details-hero__stats">
              <div className="stat-pill stat-pill--rating">
                <span className="stat-pill__star" aria-hidden="true">★</span>
                <strong>{rating}</strong>
                {movie.vote_count > 0 && (
                  <span className="stat-pill__muted">
                    ({movie.vote_count.toLocaleString()} votes)
                  </span>
                )}
              </div>
              <div className="stat-pill">
                <span className="stat-pill__label">Duration:</span>
                <strong>{formatRuntime(movie.runtime)}</strong>
              </div>
              <div className="stat-pill">
                <span className="stat-pill__label">Release Date:</span>
                <strong>{formatReleaseDate(movie.release_date)}</strong>
              </div>
            </div>

            {movie.genres && movie.genres.length > 0 && (
              <div className="movie-details-hero__genres" aria-label="Genres">
                {movie.genres.map((genre) => (
                  <span key={genre.id} className="genre-tag">
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            <div className="movie-details-hero__overview">
              <h2>Overview</h2>
              <p>{movie.overview || 'No overview available for this movie.'}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Cast Details */}
      <section className="cast-section" aria-labelledby="cast-heading">
        <div className="cast-section__header">
          <h2 id="cast-heading" className="cast-section__title">
            Cast
          </h2>
          <span className="cast-section__count">
            {cast.length} {cast.length === 1 ? 'member' : 'members'}
          </span>
        </div>

        {cast.length > 0 ? (
          <div className="cast-grid">
            {cast.map((member) => (
              <CastCard
                key={member.credit_id || `${member.id}-${member.character}`}
                member={member}
              />
            ))}
          </div>
        ) : (
          <div className="state-box">
            <p>No cast information is available for this movie.</p>
          </div>
        )}
      </section>
    </div>
  );
}

