'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Page error:', error)
  }, [error])

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="mb-4 text-4xl font-bold text-slate-900">Something went wrong</h1>
        <p className="mb-8 text-slate-600">
          We apologize for the inconvenience. Please try again or contact support if the problem
          persists.
        </p>
        <button
          onClick={reset}
          className="bg-berry-600 hover:bg-berry-700 rounded-lg px-6 py-3 font-semibold text-white transition-colors"
        >
          Try again
        </button>
      </div>
    </div>
  )
}
