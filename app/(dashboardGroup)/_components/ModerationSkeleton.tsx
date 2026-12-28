import { Skeleton } from "@/components/ui/skeleton";

// Same card as in PostComments: author, date and status, the text, a button
export function PostCommentsSkeleton({ count = 2 }: { count?: number }) {
  return (
    <div role="status" className="space-y-3">
      <span className="sr-only">Loading comments</span>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="space-y-3 rounded-xl border p-4">
          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-5 w-18" />
          </div>
          <Skeleton className="h-5 w-3/5" />
          <Skeleton className="h-8 w-16" />
        </div>
      ))}
    </div>
  );
}

export function ModerationSkeleton() {
  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[16rem_1fr]">
      <div className="space-y-1">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex justify-between px-3 py-2.5">
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-4 w-4" />
          </div>
        ))}
      </div>
      <div className="space-y-4">
        <Skeleton className="h-7 w-52" />
        <PostCommentsSkeleton />
      </div>
    </div>
  );
}
