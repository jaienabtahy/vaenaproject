import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error('Application Error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary-shell">
          <div className="ed-glass-card error-boundary-card">
            <h2>Something went wrong</h2>
            <p>
              We couldn&apos;t complete that request cleanly. You can reload the
              page, text us at (646) 404-8118, or email{' '}
              <a
                href="mailto:info@vaena.org"
                className="modal-phone-highlight modal-inline-link"
              >
                info@vaena.org
              </a>
              .
            </p>
            <div className="error-boundary-actions">
              <button
                type="button"
                className="button modal-submit-button"
                onClick={() => window.location.reload()}
              >
                Reload Page
              </button>
              <a
                href="sms:+16464048118?&body=Hi%20Vaena%2C%20interested%20in%20a%20free%20audit."
                className="button lets-talk-button"
              >
                Text (646) 404-8118
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
