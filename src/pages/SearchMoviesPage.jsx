import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, useSearchParams } from 'react-router-dom';
import { fetchMoviesByCategory } from '../store/slices/moviesSlice';
import MovieGrid from '../components/MovieGrid/MovieGrid';
import Pagination from '../components/Pagination/Pagination';
import './Pages.css';

export default function SearchMoviesPage() {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = (searchParams.get('query') || '').trim();
  const currentPage = Math.max(1, Number(searchParams.get('page')) || 1);

  const searchState = useSelector((state) => state.movies.lists.search);

  const loadResults = useCallback(() => {
    if (!query) return;
    dispatch(fetchMoviesByCategory({ category: 'search', query, page: currentPage }));
  }, [dispatch, query, currentPage]);

  useEffect(() => {
    loadResults();
  }, [loadResults]);

  // Only show the searched movies page when a search has been initiated.
  if (!query) {
    return <Navigate to="/" replace />;
  }

  const handlePageChange = (nextPage) => {
    setSearchParams({ query, page: String(nextPage) });
  };

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <h1 className="page-header__title">
            Search Results for <span className="page-header__highlight">“{query}”</span>
          </h1>
          <p className="page-header__subtitle">
            {searchState.status === 'succeeded'
              ? `${searchState.totalResults.toLocaleString()} matching movie${
                  searchState.totalResults === 1 ? '' : 's'
                } found`
              : 'Searching TMDB catalog...'}
          </p>
        </div>
        {searchState.status === 'succeeded' && searchState.totalResults > 0 && (
          <span className="page-header__badge">
            Page {searchState.page} of {searchState.totalPages}
          </span>
        )}
      </div>

      <MovieGrid
        movies={searchState.items}
        status={searchState.status}
        error={searchState.error}
        errorCode={searchState.errorCode}
        emptyMessage={`No movies matched "${query}". Try another title.`}
        onRetry={loadResults}
      />

      {searchState.status === 'succeeded' && (
        <Pagination
          currentPage={currentPage}
          totalPages={searchState.totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </section>
  );
}

