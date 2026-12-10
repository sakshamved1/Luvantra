import { PackageOpen } from 'lucide-react';
import Button from './Button';

export default function EmptyState({
  title = 'No products found',
  description = 'Try adjusting your search or filter criteria.',
  actionLabel,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-surface-border bg-white px-6 py-12 text-center">
      <PackageOpen className="mb-3 h-12 w-12 text-ink-muted" strokeWidth={1.5} />
      <p className="text-base font-medium text-ink">{title}</p>
      <p className="mt-1 max-w-md text-sm text-ink-muted">{description}</p>
      {actionLabel && onAction && (
        <Button onClick={onAction} variant="outline" size="sm" className="mt-4">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
