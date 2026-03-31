interface PaginationProps {
  page: number;
  totalPages: number;
  isDisabled?: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

export function Pagination({ page, totalPages, isDisabled = false, onPrevious, onNext }: PaginationProps) {
  if (totalPages <= 1) return null;

  const isPrevDisabled = isDisabled || page <= 1;
  const isNextDisabled = isDisabled || page >= totalPages;

  return (
    <nav className="pagination" aria-label="Product pagination">
      <button className="btn-primary" onClick={onPrevious} disabled={isPrevDisabled}>
        Previous
      </button>
      <span>
        Page {page} / {totalPages}
      </span>
      <button className="btn-primary" onClick={onNext} disabled={isNextDisabled}>
        Next
      </button>
    </nav>
  );
}

