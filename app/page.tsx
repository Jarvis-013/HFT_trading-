'use client';

import React from 'react';
import TokenDataLayer from '../components/pulse/TokenDataLayer';
import ErrorBoundary from '../components/ui/ErrorBoundary';

const App: React.FC = () => {
  return (
    <main className="min-h-screen bg-[--background] text-[--text-primary] font-sans selection:bg-[--primary-color] selection:text-white">
      <ErrorBoundary>
        <TokenDataLayer />
      </ErrorBoundary>
    </main>
  );
};

export default App;
