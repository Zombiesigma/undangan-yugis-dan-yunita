import React, { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    message: null,
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'Terjadi kendala tak terduga.',
    };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Application ErrorBoundary caught error:', error, info);
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F7F3EA] text-[#232B24] flex items-center justify-center px-6 py-12">
          <div className="max-w-md w-full border border-[#2B4031]/20 bg-[#FBF9F4] p-8 text-center space-y-4">
            <p className="text-xs tracking-[0.2em] uppercase text-[#5E7351]">
              A Quiet Sundanese Celebration
            </p>
            <h1 className="font-display text-3xl text-[#2B4031]">Terjadi Gangguan Memuat Halaman</h1>
            <p className="text-sm text-[#5C4736] leading-relaxed">
              Mohon muat ulang halaman atau periksa akses Firestore pada proyek Firebase Anda.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 bg-[#2B4031] text-[#F7F3EA] text-xs font-medium cursor-pointer hover:bg-[#38523F] transition-colors"
            >
              Muat Ulang Halaman
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
