import { Skeleton } from "@/components/ui/skeleton";

// Same card as CommentItem: title, date and buttons on top, then the text
export function CommentsSkeleton() {
  return (
    <div className="max-w-3xl space-y-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="space-y-2 rounded-xl border p-4">
          <div className="flex min-h-8 items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-3 w-20" />
            </div>
            <Skeleton className="h-6 w-14" />
          </div>
          <Skeleton className="h-5 w-2/3" />
        </div>
      ))}
    </div>
  );
}
