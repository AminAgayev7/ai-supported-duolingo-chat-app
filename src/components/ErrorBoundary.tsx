'use client';

import { Component, type ReactNode } from "react";

type ErrorBoundaryProps = {
    children: ReactNode;
    fallback?: ReactNode;
};

type ErrorBoundaryState = {
    hasError: boolean;
    errorMessage: string;
};

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false, errorMessage: "" };
    }

    static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
        const message = error instanceof Error ? error.message : "Something went wrong";
        return { hasError: true, errorMessage: message };
    }

    componentDidCatch(error: unknown): void {
        console.error("ErrorBoundary caught:", error);
    }

    render(): ReactNode {
        if (this.state.hasError) {
            return this.props.fallback ?? (
                <div className="p-4 rounded-lg bg-red-950/30 border border-red-800/50 text-center">
                    <p className="text-red-400 font-bold mb-1">Something went wrong</p>
                    <p className="text-red-300 text-sm">{this.state.errorMessage}</p>
                    <button
                        onClick={() => this.setState({ hasError: false, errorMessage: "" })}
                        className="mt-3 px-4 py-1 text-sm rounded-lg bg-red-800 hover:bg-red-700 text-white transition-colors"
                    >
                        Try again
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}