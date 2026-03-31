interface ResultsMetaProps {
  page: number;
  totalPages: number;
  total: number;
  isRefreshing: boolean;
  isVisible: boolean;
}

export function ResultsMeta({ page, totalPages, total, isRefreshing, isVisible }: ResultsMetaProps) {
  if (!isVisible) return null;

  return (
    <div className="results-meta" aria-live="polite">
      <p>
        Showing page {page} of {totalPages} ({total} total products)
      </p>
      {isRefreshing ? (
        <span className="refresh-indicator" aria-label="Refreshing results">
          <span className="spin" aria-hidden="true">
            ⟳
          </span>
          Updating…
        </span>
      ) : null}
    </div>
  );
}

