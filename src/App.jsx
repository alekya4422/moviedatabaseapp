import { Provider } from 'react-redux';
import { BrowserRouter, Navigate, Route, Routes, useInRouterContext } from 'react-router-dom';
import { store } from './store';
import Layout from './components/Layout/Layout';
import MovieListPage from './pages/MovieListPage';
import SearchMoviesPage from './pages/SearchMoviesPage';
import MovieDetailsPage from './pages/MovieDetailsPage';

function AppRoutes() {
  return (
    <Layout>
      <Routes>
        <Route
          path="/"
          element={
            <MovieListPage
              category="popular"
              title="Trending Now"
              subtitle="Discover the most talked-about films worldwide."
            />
          }
        />
        <Route
          path="/top-rated"
          element={
            <MovieListPage
              category="topRated"
              title="Critically Acclaimed"
              subtitle="Highest-rated cinema of all time."
            />
          }
        />
        <Route
          path="/upcoming"
          element={
            <MovieListPage
              category="upcoming"
              title="Coming Soon"
              subtitle="Fresh releases arriving in theaters soon."
            />
          }
        />
        <Route path="/search" element={<SearchMoviesPage />} />
        <Route path="/movie/:id" element={<MovieDetailsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  const inRouter = useInRouterContext();
  const content = (
    <Provider store={store}>
      <AppRoutes />
    </Provider>
  );

  return inRouter ? content : <BrowserRouter>{content}</BrowserRouter>;
}
