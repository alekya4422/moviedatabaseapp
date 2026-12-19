import { getTmdbImageUrl } from '../../config/tmdb';
import './CastCard.css';

export default function CastCard({ member }) {
  const profileUrl = getTmdbImageUrl(member.profile_path, 'w300');
  const originalName = member.original_name || member.name || 'Unknown Actor';
  const characterName = member.character || 'Uncredited';

  return (
    <article className="cast-card">
      <div className="cast-card__image-wrap">
        {profileUrl ? (
          <img
            src={profileUrl}
            alt={originalName}
            className="cast-card__image"
            loading="lazy"
          />
        ) : (
          <div className="cast-card__fallback" aria-label="No photo available">
            <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
          </div>
        )}
      </div>

      <div className="cast-card__body">
        <h3 className="cast-card__name" title={originalName}>
          {originalName}
        </h3>
        <p className="cast-card__character" title={characterName}>
          as {characterName}
        </p>
      </div>
    </article>
  );
}

