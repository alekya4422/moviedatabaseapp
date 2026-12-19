import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { fetchMoviesByCategory } from '../store/slices/moviesSlice';
import MovieGrid from '../components/MovieGrid/MovieGrid';
import Pagination from '../components/Pagination/Pagination';
import './Pages.css';

export default function MovieListPage({ category, title, subtitle }) {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Math.max(1, Number(searchParams.get('page')) || 1);

  const listState = useSelector((state) => state.movies.lists[category]);

  const loadMovies = useCallback(() => {
    dispatch(fetchMoviesByCategory({ category, page: currentPage }));
  }, [dispatch, category, currentPage]);

  useEffect(() => {
    loadMovies();
  }, [loadMovies]);

  const handlePageChange = (nextPage) => {
    setSearchParams({ page: String(nextPage) });
  };

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <h1 className="page-header__title">{title}</h1>
          <p className="page-header__subtitle">{subtitle}</p>
        </div>
        {listState.status === 'succeeded' && (
          <span className="page-header__badge">
            Page {listState.page} of {listState.totalPages}
          </span>
        )}
      </div>

      <MovieGrid
        movies={listState.items}
        status={listState.status}
        error={listState.error}
        errorCode={listState.errorCode}
        onRetry={loadMovies}
      />

      {listState.status === 'succeeded' && (
        <Pagination
          currentPage={currentPage}
          totalPages={listState.totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </section>
  );
}

