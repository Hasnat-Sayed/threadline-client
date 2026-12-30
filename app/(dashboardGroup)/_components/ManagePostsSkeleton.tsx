import { Skeleton } from "@/components/ui/skeleton";

const FILTER_WIDTHS = ["w-16", "w-28", "w-20", "w-26", "w-27", "w-25"];

// Same layout as ManagePostsBrowser: filters, search, then one row per post
export function ManagePostsSkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {FILTER_WIDTHS.map((width) => (
            <Skeleton key={width} className={`h-8 ${width}`} />
          ))}
        </div>
        <div className="flex justify-between gap-3">
          <Skeleton className="h-9 w-full sm:max-w-sm" />
          <Skeleton className="h-9 w-32 shrink-0" />
        </div>
      </div>

      <div className="divide-y rounded-2xl border">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col gap-4 p-4 lg:flex-row lg:items-center"
          >
            <div className="flex min-w-0 flex-1 items-center gap-4">
              <Skeleton className="aspect-video w-24 shrink-0" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-3 w-56 max-w-full" />
              </div>
            </div>
            <div className="flex gap-2 lg:pl-6">
              <Skeleton className="h-8 w-26" />
              <Skeleton className="size-8" />
              <Skeleton className="h-8 w-17" />
              <Skeleton className="size-8" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
