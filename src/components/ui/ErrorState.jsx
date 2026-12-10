import { AlertCircle } from 'lucide-react';
import Button from './Button';

export default function ErrorState({
  message = 'Something went wrong while loading data.',
  onRetry,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-red-200 bg-red-50/50 px-6 py-10 text-center">
      <AlertCircle className="mb-3 h-10 w-10 text-red-500" />
      <p className="text-base font-medium text-ink">Unable to load content</p>
      <p className="mt-1 max-w-md text-sm text-ink-muted">{message}</p>
      {onRetry && (
        <Button onClick={onRetry} variant="outline" size="sm" className="mt-4">
          Retry
        </Button>
      )}
    </div>
  );
}
