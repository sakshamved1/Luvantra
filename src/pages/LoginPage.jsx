import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import {
  clearAuthError,
  loginUser,
  loginWithGoogle,
} from '../features/auth/authSlice';
import { addToast } from '../features/toast/toastSlice';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, loading, error } = useSelector((state) => state.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const redirectTo = location.state?.from?.pathname || '/';

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(addToast({ message: 'Welcome back!', type: 'success' }));
      navigate(redirectTo, { replace: true });
    }
  }, [dispatch, isAuthenticated, navigate, redirectTo]);

  useEffect(() => () => dispatch(clearAuthError()), [dispatch]);

  const validate = () => {
    const errs = {};
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!password) {
      errs.password = 'Password is required.';
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    dispatch(loginUser({ email: email.trim(), password }));
  };

  return (
    <section className="flex min-h-[calc(100vh-10rem)] items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-md border border-surface-border bg-white p-6 shadow-sm">
        <h1 className="mb-5 text-center text-xl font-medium text-ink">
          User Login
        </h1>

        {error && (
          <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Input
            id="login-email"
            type="email"
            label="Email address"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={fieldErrors.email}
          />
          <Input
            id="login-password"
            type="password"
            label="Password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={fieldErrors.password}
          />
          <Button type="submit" fullWidth disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </Button>
        </form>

        <Button
          variant="outline"
          fullWidth
          disabled={loading}
          onClick={() => dispatch(loginWithGoogle())}
          className="mt-3"
        >
          Continue with Google
        </Button>

        <p className="mt-4 text-center text-sm text-ink">
          Don&apos;t have account?{' '}
          <Link
            to="/signup"
            state={location.state}
            className="text-primary hover:underline"
          >
            Signup
          </Link>
        </p>
      </div>
    </section>
  );
}
