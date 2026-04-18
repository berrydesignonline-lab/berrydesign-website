export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="border-berry-200 border-t-berry-600 h-12 w-12 animate-spin rounded-full border-4" />
        <p className="text-slate-500">Loading...</p>
      </div>
    </div>
  )
}
