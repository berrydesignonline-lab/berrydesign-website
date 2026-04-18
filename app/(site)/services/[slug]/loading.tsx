export default function Loading() {
  return (
    <div className="py-24">
      <div className="container max-w-4xl">
        <div className="h-16 w-2/3 bg-slate-200 rounded-lg animate-pulse mb-6" />
        <div className="h-8 w-full bg-slate-200 rounded-lg animate-pulse mb-4" />
        <div className="h-8 w-3/4 bg-slate-200 rounded-lg animate-pulse" />
      </div>
    </div>
  );
}
