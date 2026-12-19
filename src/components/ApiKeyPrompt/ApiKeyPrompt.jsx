import { useState } from 'react';
import { getTmdbApiKey, setTmdbApiKey } from '../../config/tmdb';
import './ApiKeyPrompt.css';

export default function ApiKeyPrompt({ message, onRetry }) {
  const [inputKey, setInputKey] = useState(() => getTmdbApiKey());

  const handleSave = (event) => {
    event.preventDefault();
    if (!inputKey.trim()) return;
    setTmdbApiKey(inputKey);
    if (onRetry) {
      onRetry();
    }
  };

  return (
    <section className="api-prompt" role="alert">
      <h2 className="api-prompt__title">TMDB API Key Required</h2>
      <p className="api-prompt__text">{message}</p>
      <p className="api-prompt__hint">
        Generate a free v3 API key from{' '}
        <a
          href="https://www.themoviedb.org/settings/api"
          target="_blank"
          rel="noreferrer"
        >
          TMDB API Settings
        </a>{' '}
        and either set <code>VITE_TMDB_API_KEY</code> in <code>.env</code> or paste it below to test immediately.
      </p>
      <form className="api-prompt__form" onSubmit={handleSave}>
        <input
          type="text"
          className="api-prompt__input"
          placeholder="Paste your TMDB v3 API key..."
          aria-label="TMDB v3 API key"
          value={inputKey}
          onChange={(event) => setInputKey(event.target.value)}
        />
        <button type="submit" className="api-prompt__btn">
          Save Key &amp; Load Movies
        </button>
      </form>
    </section>
  );
}

