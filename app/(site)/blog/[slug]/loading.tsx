export default function Loading() {
  return (
    <article className="pb-24">
      <div className="bg-slate-50 py-24">
        <div className="container max-w-3xl">
          <div className="h-6 w-20 animate-pulse rounded bg-slate-200" />
          <div className="mt-4 h-16 w-full animate-pulse rounded-lg bg-slate-200" />
          <div className="mt-4 h-6 w-3/4 animate-pulse rounded bg-slate-200" />
        </div>
      </div>
    </article>
  )
}
