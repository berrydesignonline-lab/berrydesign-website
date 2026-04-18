export default function Loading() {
  return (
    <div className="pb-24">
      <div className="h-[60vh] bg-slate-200 animate-pulse" />
      <div className="container mt-16 max-w-5xl">
        <div className="h-8 w-1/4 bg-slate-200 rounded animate-pulse mb-8" />
        <div className="space-y-4">
          <div className="h-6 w-full bg-slate-200 rounded animate-pulse" />
          <div className="h-6 w-full bg-slate-200 rounded animate-pulse" />
          <div className="h-6 w-3/4 bg-slate-200 rounded animate-pulse" />
        </div>
      </div>
    </div>
  );
}
