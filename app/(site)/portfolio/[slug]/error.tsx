'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Project page error:', error);
  }, [error]);

  return (
    <div className="py-24">
      <div className="container text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Failed to load project</h1>
        <button
          onClick={reset}
          className="px-6 py-3 bg-berry-600 text-white font-semibold rounded-lg hover:bg-berry-700"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
