import { useNavigate } from 'react-router-dom';
import { getTmdbImageUrl } from '../../config/tmdb';
import './MovieCard.css';

export default function MovieCard({ movie }) {
  const navigate = useNavigate();
  const posterUrl = getTmdbImageUrl(movie.poster_path, 'w500');
  const hasVote = typeof movie.vote_average === 'number';
  const badgeRating = hasVote && movie.vote_average > 0 ? movie.vote_average.toFixed(1) : 'NR';
  const exactRating = hasVote ? movie.vote_average : 'NR';

  return (
    <article className="movie-card">
      <div className="movie-card__poster-wrap">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={movie.title}
            className="movie-card__poster"
            loading="lazy"
          />
        ) : (
          <div className="movie-card__poster-fallback" aria-label="No poster available">
            <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <circle cx="9" cy="10" r="1.5" />
              <path d="M21 16l-5-5-4 4-2-2-7 7" />
            </svg>
            <span>No Poster</span>
          </div>
        )}
        <span className="movie-card__rating" aria-label={`Rating ${badgeRating}`}>
          <span className="movie-card__star" aria-hidden="true">★</span>
          <span>{badgeRating}</span>
        </span>
      </div>

      <div className="movie-card__body">
        <h2 className="movie-card__title" title={movie.title}>
          {movie.title}
        </h2>
        <div className="movie-card__meta">
          <span>{movie.release_date ? movie.release_date.slice(0, 4) : 'TBA'}</span>
          <span className="movie-card__rating-inline">
            Rating: <span className="movie-card__rating-value">{exactRating}</span>
          </span>
        </div>
        <button
          type="button"
          className="movie-card__btn"
          onClick={() => navigate(`/movie/${movie.id}`)}
        >
          View Details
        </button>
      </div>
    </article>
  );
}
