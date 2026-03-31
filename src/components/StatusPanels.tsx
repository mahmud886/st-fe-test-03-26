import { AlertCircle } from 'lucide-react';

interface ErrorPanelProps {
  message: string;
  onRetry: () => void;
}

export function ErrorPanel({ message, onRetry }: ErrorPanelProps) {
  return (
    <div className="status-panel error-panel" role="alert" aria-live="assertive">
      <AlertCircle />
      <p>{message}</p>
      <button className="btn-primary" onClick={onRetry}>
        Retry
      </button>
    </div>
  );
}

export function EmptyResultsPanel() {
  return (
    <div className="status-panel" role="status" aria-live="polite">
      <p>No products found for this filter/search combination.</p>
    </div>
  );
}

