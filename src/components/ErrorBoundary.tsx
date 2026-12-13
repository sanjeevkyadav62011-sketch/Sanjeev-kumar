import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    let readable = error.message || 'An unexpected application error occurred.';
    try {
      const parsed = JSON.parse(error.message);
      if (parsed && typeof parsed.error === 'string') {
        readable = `Database operation (${parsed.operationType ?? 'unknown'}) could not complete: ${parsed.error}`;
      }
    } catch {
      // Plain error string
    }
    return { hasError: true, message: readable };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('AgroMitrr ErrorBoundary caught:', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, message: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto my-12 max-w-2xl border border-[#DDD6C5] bg-[#F3EFE5] p-8 text-[#1C1917]">
          <div className="flex items-start gap-4">
            <AlertTriangle className="mt-1 h-6 w-6 shrink-0 text-[#B45309]" />
            <div className="space-y-3">
              <h2 className="font-serif text-2xl font-semibold">Something went wrong</h2>
              <p className="text-sm leading-relaxed text-[#57534E]">{this.state.message}</p>
              <button
                type="button"
                onClick={this.handleReset}
                className="inline-flex items-center gap-2 bg-[#14532D] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0F3F22]"
              >
                <RotateCcw className="h-4 w-4" />
                Try again
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
