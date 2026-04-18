export default function Loading() {
  return (
    <div className="py-24">
      <div className="container">
        <div className="max-w-4xl mx-auto text-center">
          <div className="h-16 w-2/3 bg-slate-200 rounded-lg animate-pulse mx-auto mb-8" />
          <div className="grid gap-8 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-64 bg-slate-200 rounded-2xl animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
