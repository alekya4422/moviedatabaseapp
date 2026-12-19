import Navbar from '../Navbar/Navbar';
import './Layout.css';

export default function Layout({ children }) {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main container">{children}</main>
      <footer className="app-footer">
        <div className="container app-footer__inner">
          <span>movieDB — Powered by TMDB API</span>
          <span>React • Redux Toolkit • React Router</span>
        </div>
      </footer>
    </div>
  );
}

