import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
    children: ReactNode;
}

interface State {
    hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
    state: State = { hasError: false };

    static getDerivedStateFromError(): State {
        return { hasError: true };
    }

    componentDidCatch(error: Error, info: ErrorInfo) {
        console.error('App render error:', error, info);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center justify-center px-6 bg-[#0a0a0a] text-white text-center">
                    <div className="max-w-md space-y-4">
                        <h1 className="text-2xl font-black tracking-tight">Something went wrong</h1>
                        <p className="text-sm text-zinc-400">
                            The page hit an unexpected error or an updated version was deployed. Please reload to continue.
                        </p>
                        <button
                            type="button"
                            onClick={() => window.location.reload()}
                            className="px-6 py-3 rounded-xl bg-[#e11d48] text-white text-xs font-bold uppercase tracking-wider hover:bg-rose-700 transition-colors"
                        >
                            Reload Page
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
