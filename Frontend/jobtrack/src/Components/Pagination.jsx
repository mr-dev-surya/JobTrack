function Pagination({ totalPages, currentPage, setCurrentPage }) {
  // Keep a maximum of five page numbers visible.
  const maxVisiblePages = 5;

  // Calculate the visible page range around the current page.
  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));

  let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

  // Adjust the range when approaching the last page.
  startPage = Math.max(1, endPage - maxVisiblePages + 1);

  // Generate the visible page numbers.
  const pages = Array.from(
    { length: endPage - startPage + 1 },
    (_, index) => startPage + index,
  );

  return (
    <div className="d-flex justify-content-between align-items-center mt-3">
      {/* Previous button */}
      <button
        className="btn btn-primary px-3"
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
      >
        Previous
      </button>

      <div className="d-flex align-items-center">
        {/* Display the first page when it is outside the visible range. */}
        {startPage > 1 && (
          <>
            <button
              className="mx-1 btn btn-outline-secondary"
              onClick={() => setCurrentPage(1)}
            >
              1
            </button>
            {startPage > 2 && <span className="mx-1">...</span>}
          </>
        )}

        {/* Display the current page range. */}
        {pages.map((pageNum) => (
          <button
            key={pageNum}
            className={`mx-1 btn ${
              pageNum === currentPage ? "btn-primary" : "btn-outline-secondary"
            }`}
            onClick={() => setCurrentPage(pageNum)}
          >
            {pageNum}
          </button>
        ))}

        {/* Display the last page when it is outside the visible range. */}
        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && <span className="mx-1">...</span>}
            <button
              className="mx-1 btn btn-outline-secondary"
              onClick={() => setCurrentPage(totalPages)}
            >
              {totalPages}
            </button>
          </>
        )}
      </div>

      {/* Next button */}
      <button
        className="btn btn-primary px-3"
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;
