export default function Loading() {
  return (
    <div className="py-24">
      <div className="container max-w-6xl">
        <div className="grid gap-16 lg:grid-cols-2">
          <div className="h-64 bg-slate-200 rounded-2xl animate-pulse" />
          <div className="h-96 bg-slate-200 rounded-2xl animate-pulse" />
        </div>
      </div>
    </div>
  );
}
