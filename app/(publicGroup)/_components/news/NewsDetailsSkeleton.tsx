export function NewsDetailsSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="h-9 w-3/4 rounded-lg bg-muted" />
      <div className="h-4 w-1/3 rounded-lg bg-muted" />
      <div className="aspect-video rounded-2xl bg-muted" />
      <div className="h-32 rounded-2xl bg-muted" />
    </div>
  );
}
