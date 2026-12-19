import './Pagination.css';

/**
 * Generates a compact page list with ellipses around the active page.
 * @param {number} currentPage
 * @param {number} totalPages
 * @returns {Array<number | string>}
 */
function buildPageNumbers(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) {
    pages.push('left-ellipsis');
  }

  for (let page = start; page <= end; page += 1) {
    pages.push(page);
  }

  if (end < totalPages - 1) {
    pages.push('right-ellipsis');
  }

  pages.push(totalPages);
  return pages;
}

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (!totalPages || totalPages <= 1) {
    return null;
  }

  const pageItems = buildPageNumbers(currentPage, totalPages);

  const goToPage = (page) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    onPageChange(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        type="button"
        className="pagination__btn pagination__btn--nav"
        disabled={currentPage <= 1}
        onClick={() => goToPage(currentPage - 1)}
      >
        Previous
      </button>

      <div className="pagination__pages">
        {pageItems.map((item) =>
          typeof item === 'string' ? (
            <span key={item} className="pagination__ellipsis" aria-hidden="true">
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              className={`pagination__btn ${
                item === currentPage ? 'pagination__btn--active' : ''
              }`}
              aria-current={item === currentPage ? 'page' : undefined}
              onClick={() => goToPage(item)}
            >
              {item}
            </button>
          )
        )}
      </div>

      <button
        type="button"
        className="pagination__btn pagination__btn--nav"
        disabled={currentPage >= totalPages}
        onClick={() => goToPage(currentPage + 1)}
      >
        Next
      </button>
    </nav>
  );
}

