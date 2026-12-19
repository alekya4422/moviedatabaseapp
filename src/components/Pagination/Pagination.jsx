import './Pagination.css';

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  const maxPages = totalPages || 1;

  const goToPage = (page) => {
    if (page < 1 || page > maxPages || page === currentPage) return;
    onPageChange(page);
    try {
      window.scrollTo?.({ top: 0, behavior: 'smooth' });
    } catch {
      // Ignore unimplemented scrollTo in test environments (e.g. JSDOM).
    }
  };

  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        type="button"
        className="pagination__btn pagination__btn--nav"
        disabled={currentPage <= 1}
        onClick={() => goToPage(currentPage - 1)}
      >
        Prev
      </button>

      <div className="pagination__status">
        <p className="pagination__page-num" aria-current="page">
          {currentPage}
        </p>
        {maxPages > 1 && (
          <span className="pagination__total">of {maxPages}</span>
        )}
      </div>

      <button
        type="button"
        className="pagination__btn pagination__btn--nav"
        disabled={currentPage >= maxPages}
        onClick={() => goToPage(currentPage + 1)}
      >
        Next
      </button>
    </nav>
  );
}
