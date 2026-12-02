'use client';

import { Component, ReactNode } from 'react';
import Link from 'next/link';
import { HiArrowLeft } from 'react-icons/hi2';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center px-4">
          <div className="text-center space-y-6 max-w-lg">
            <p className="font-display text-6xl text-gradient-gold tracking-wider">
              OOPS
            </p>
            <h1 className="font-display text-2xl text-white tracking-wider">
              SOMETHING WENT WRONG
            </h1>
            <p className="text-white/60 leading-relaxed">
              Something unexpected happened. Please try refreshing the page.
            </p>
            <div className="flex items-center justify-center gap-4 pt-4">
              <Link href="/" className="btn-primary">
                <HiArrowLeft />
                Back to Home
              </Link>
              <button
                onClick={() => window.location.reload()}
                className="btn-secondary"
              >
                Refresh Page
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
