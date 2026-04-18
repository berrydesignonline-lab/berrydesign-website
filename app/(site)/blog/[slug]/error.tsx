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
    console.error('Blog post error:', error)
  }, [error])

  return (
    <div className="py-24">
      <div className="container text-center">
        <h1 className="mb-4 text-3xl font-bold text-slate-900">Failed to load post</h1>
        <button
          onClick={reset}
          className="bg-berry-600 hover:bg-berry-700 rounded-lg px-6 py-3 font-semibold text-white"
        >
          Try again
        </button>
      </div>
    </div>
  )
}
