import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import './Navbar.css';

const NAV_ITEMS = [
  { to: '/', label: 'Popular', end: true },
  { to: '/top-rated', label: 'Top Rated' },
  { to: '/upcoming', label: 'Upcoming' },
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  // Sync navbar input with URL query when on the search page; clear when leaving.
  useEffect(() => {
    if (location.pathname === '/search') {
      setQuery(searchParams.get('query') || '');
    } else {
      setQuery('');
    }
    setMenuOpen(false);
  }, [location.pathname, searchParams]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    navigate(`/search?query=${encodeURIComponent(trimmed)}&page=1`);
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar__inner container">
        <div className="navbar__brand-row">
          <Link to="/" className="navbar__brand" aria-label="movieDB Home">
            <span className="navbar__logo-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2">
                <rect x="2" y="4" width="20" height="16" rx="3" />
                <path d="M7 4v16M17 4v16M2 9h5M17 9h5M2 15h5M17 15h5" />
              </svg>
            </span>
            <h1 className="navbar__title">movieDB</h1>
          </Link>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? (
                <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>

        <div className={`navbar__collapsible ${menuOpen ? 'is-open' : ''}`}>
          <nav className="navbar__nav" aria-label="Primary movie categories">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                }
              >
                <h2 className="navbar__link-heading">{item.label}</h2>
              </NavLink>
            ))}
          </nav>

          <form className="navbar__search" onSubmit={handleSubmit} role="search">
            <input
              type="search"
              className="navbar__search-input"
              placeholder="Search movies..."
              aria-label="Search movies"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button type="submit" className="navbar__search-btn">
              Search
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
