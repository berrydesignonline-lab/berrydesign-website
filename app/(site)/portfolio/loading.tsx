export default function Loading() {
  return (
    <div className="py-24">
      <div className="container">
        <div className="h-16 w-1/3 bg-slate-200 rounded-lg animate-pulse mx-auto mb-16" />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="rounded-2xl overflow-hidden bg-slate-200 animate-pulse h-72" />
          ))}
        </div>
      </div>
    </div>
  );
}
