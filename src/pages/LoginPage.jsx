import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

export default function LoginPage() {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <section className="flex min-h-[calc(100vh-10rem)] items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-md border border-surface-border bg-white p-6 shadow-sm">
        <h1 className="mb-5 text-center text-xl font-medium text-ink">
          User Login
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            id="login-email"
            type="email"
            label="Email address"
            placeholder="Enter email"
            required
          />
          <Input
            id="login-password"
            type="password"
            label="Password"
            placeholder="Enter password"
            required
          />
          <Button type="submit" fullWidth>
            Login
          </Button>
        </form>

        <p className="mt-4 text-center text-sm text-ink">
          Don&apos;t have account?{' '}
          <Link to="/signup" className="text-primary hover:underline">
            Signup
          </Link>
        </p>
      </div>
    </section>
  );
}
