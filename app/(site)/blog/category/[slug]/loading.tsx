export default function Loading() {
  return (
    <div className="py-24">
      <div className="container">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mx-auto h-6 w-20 animate-pulse rounded bg-slate-200" />
          <div className="mx-auto mt-4 h-12 w-64 animate-pulse rounded-lg bg-slate-200" />
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i}>
              <div className="aspect-[16/9] animate-pulse rounded-xl bg-slate-200" />
              <div className="mt-4 h-6 w-full animate-pulse rounded bg-slate-200" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
