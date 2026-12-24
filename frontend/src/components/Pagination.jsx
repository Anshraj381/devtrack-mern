
import {
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

export default function Pagination({
  page,
  totalPages,
  onPageChange,
}) {
  if (totalPages === 0) return null;

  return (
    <nav
      className="pagination"
      aria-label="Issue pagination"
    >
      <span className="muted-text">
        Page {page} of {totalPages}
      </span>

      <div className="pagination-actions">
        <button
          className="secondary-button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeft size={16} />
          Previous
        </button>

        <span
          className="current-page"
          aria-current="page"
        >
          {page}
        </span>

        <button
          className="secondary-button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next
          <ChevronRight size={16} />
        </button>
      </div>
    </nav>
  );
}
