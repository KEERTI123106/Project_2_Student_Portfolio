
import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
      error: null
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      error
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Portfolio Application Error:", error);
    console.error("Error Details:", errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-container">
          <h1>Oops! Something went wrong.</h1>

          <p>
            An unexpected error occurred while loading
            the portfolio.
          </p>

          <pre>
            {this.state.error?.message}
          </pre>

          <button onClick={() => window.location.reload()}>
            Reload Website
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;