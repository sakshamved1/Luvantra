import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

export default function SignupPage() {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <section className="flex min-h-[calc(100vh-10rem)] items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-md border border-surface-border bg-white p-6 shadow-sm">
        <h1 className="mb-5 text-center text-xl font-medium text-ink">
          User Signup
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            id="signup-name"
            type="text"
            label="Name"
            placeholder="Enter Name"
            required
          />
          <Input
            id="signup-email"
            type="email"
            label="Email address"
            placeholder="Enter email"
            required
          />
          <Input
            id="signup-password"
            type="password"
            label="Password"
            placeholder="Enter password"
            required
          />
          <Button type="submit" fullWidth>
            Signup
          </Button>
        </form>

        <p className="mt-4 text-center text-sm text-ink">
          Already have account?{' '}
          <Link to="/login" className="text-primary hover:underline">
            Login
          </Link>
        </p>
      </div>
    </section>
  );
}
