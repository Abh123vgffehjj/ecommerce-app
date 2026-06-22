import { AlertTriangle } from 'lucide-react';

const ErrorState = ({ message = 'Something went wrong. Please try again.', onRetry }) => (
  <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-red-200 dark:border-red-900/40 bg-red-50 dark:bg-red-900/10 py-16 text-center">
    <AlertTriangle size={36} className="text-red-500" />
    <p className="max-w-sm text-sm text-red-600 dark:text-red-400">{message}</p>
    {onRetry && (
      <button onClick={onRetry} className="btn-outline">
        Try again
      </button>
    )}
  </div>
);

export default ErrorState;
