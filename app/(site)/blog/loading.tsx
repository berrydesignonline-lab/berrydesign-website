export default function Loading() {
  return (
    <div className="py-24">
      <div className="container">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i}>
              <div className="aspect-[16/9] animate-pulse rounded-xl bg-slate-200" />
              <div className="mt-4 h-4 w-20 animate-pulse rounded bg-slate-200" />
              <div className="mt-2 h-6 w-full animate-pulse rounded bg-slate-200" />
              <div className="mt-2 h-4 w-3/4 animate-pulse rounded bg-slate-200" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
