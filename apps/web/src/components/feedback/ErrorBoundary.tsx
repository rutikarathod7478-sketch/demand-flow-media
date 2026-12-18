'use client';

import { Component, type ErrorInfo, type ReactNode } from 'react';
import styles from './ErrorFallback.module.css';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected rendering error occurred.',
    };
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('[ErrorBoundary]', error, info.componentStack);
  }

  private handleReset = () => {
    this.setState({ hasError: false, errorMessage: null });
  };

  override render() {
    if (this.state.hasError) {
      return (
        <div role="alert" className={styles.fallbackBox}>
          <h2 className={styles.title}>
            {this.props.fallbackTitle ?? 'Something went wrong'}
          </h2>
          <p className={styles.message}>{this.state.errorMessage}</p>
          <button type="button" onClick={this.handleReset} className={styles.retryButton}>
            Retry
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
