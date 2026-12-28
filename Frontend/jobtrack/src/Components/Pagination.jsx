function Pagination({ totalPages, currentPage, setCurrentPage }) {
  return (
    <div className="d-flex justify-content-between">
      <button
        className="btn btn-primary px-3"
        disabled={currentPage == 1}
        onClick={() => setCurrentPage(currentPage - 1)}
      >
        Previous
      </button>
      <div>
        {Array.from({ length: totalPages }, (_, index) => {
          const pageNum = index + 1;
          return (
            <button
              key={pageNum}
              className={`mx-1 btn ${pageNum == currentPage ? "btn-primary" : "btn-outline-secondary"}`}
              onClick={() => setCurrentPage(pageNum)}
            >
              {pageNum}
            </button>
          );
        })}
      </div>
      <button
        className="btn btn-primary px-3"
        disabled={currentPage == totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;
