import { Link } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import Button from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[calc(100vh-10rem)] flex-col items-center justify-center px-4 text-center">
      <SearchX className="mb-4 h-14 w-14 text-ink-muted" strokeWidth={1.5} />
      <h1 className="text-5xl font-bold text-ink">404</h1>
      <p className="mt-2 text-lg font-medium text-ink">Page not found</p>
      <p className="mt-1 max-w-md text-sm text-ink-muted">
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <Link to="/" className="mt-6">
        <Button>Return Home</Button>
      </Link>
    </section>
  );
}
