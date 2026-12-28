import { Skeleton } from "@/components/ui/skeleton";
import { NewsSkeleton } from "../news/NewsSkeleton";

export function AuthorSkeleton() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Skeleton className="size-16 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-7 w-44" />
          <Skeleton className="h-4 w-24" />
        </div>
      </div>
      <NewsSkeleton />
    </div>
  );
}
