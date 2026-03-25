import React from 'react';

// Fallback wrapper to catch WebGL context drops or React render issues
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#000a1f] p-8 text-center z-50">
          <div className="text-red-500 mb-6 drop-shadow-[0_0_15px_rgba(255,0,0,0.8)]">
            <svg className="w-20 h-20 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-red-400 mb-2">Graphics Rendering Error</h2>
          <p className="text-cyan-100 max-w-md leading-relaxed mb-6">
            The 3D environment encountered a WebGL context loss or a high-res texture failed to load properly.
          </p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-8 py-3 bg-red-900/40 hover:bg-red-800/60 border border-red-500/50 rounded-xl text-white font-bold tracking-widest uppercase transition-all shadow-[0_0_15px_rgba(255,0,0,0.2)]"
          >
            Reload Explorer
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
