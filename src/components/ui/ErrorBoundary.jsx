import { Component } from 'react';
import { AlertTriangle } from 'lucide-react';
import Button from './Button';

// Catches unexpected render errors so the app shows a recovery screen instead of crashing
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
          <AlertTriangle className="mb-4 h-12 w-12 text-amber-500" />
          <h1 className="text-xl font-semibold text-ink">Something went wrong</h1>
          <p className="mt-2 max-w-md text-sm text-ink-muted">
            An unexpected error occurred while rendering this page.
          </p>
          <div className="mt-6 flex gap-3">
            <Button onClick={() => window.location.assign('/')}>Go Home</Button>
            <Button variant="outline" onClick={() => window.location.reload()}>
              Reload Page
            </Button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
