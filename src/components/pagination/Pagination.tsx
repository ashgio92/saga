import './pagination.css';

interface PaginationProps {
  totalPages: number;
  page: number;
  goToNextPage: () => void;
  goToPreviousPage: () => void;
}

export default function Pagination({
  totalPages,
  page,
  goToNextPage,
  goToPreviousPage,
}: PaginationProps) {
  return (
    <>
      {totalPages > 1 && (
        <div className="pagination-container">
          <button
            onClick={goToPreviousPage}
            disabled={page === 1}
          >
            Previous
          </button>
          <span>
            Page {page} of {totalPages}
          </span>
          <button
            onClick={goToNextPage}
            disabled={page === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </>
  );
}