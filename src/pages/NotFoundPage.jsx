import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[calc(100vh-10rem)] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-5xl font-bold text-ink">404</h1>
      <p className="mt-3 text-base text-ink-muted">
        The page you are looking for could not be found.
      </p>
      <Link to="/" className="mt-6">
        <Button>Return Home</Button>
      </Link>
    </section>
  );
}
