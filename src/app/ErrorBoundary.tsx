import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Button } from '@/design-system/Button';

interface ErrorBoundaryProps {
  readonly children: ReactNode;
}

interface ErrorBoundaryState {
  readonly hasError: boolean;
}

/**
 * Top-level fault isolation boundary so an unexpected runtime error
 * never leaves visitors on a blank screen.
 */
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  override state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('[FrozenGamepad] Unhandled UI error:', error, info);
  }

  override render(): ReactNode {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-[#FAFBFD] px-6 text-center text-[#0B0E2C]">
          <h1 className="text-2xl font-bold">Something went wrong.</h1>
          <p className="mt-2 max-w-md text-sm text-[#4A5578]">
            An unexpected error occurred while rendering this page. Reloading usually resolves it.
          </p>
          <Button
            variant="primary"
            size="md"
            className="mt-6"
            onClick={() => window.location.reload()}
          >
            Reload Page
          </Button>
        </main>
      );
    }

    return this.props.children;
  }
}
