import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

// Same size as StatCard
export function StatCardSkeleton() {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="my-0.5 h-4 w-24" />
      </CardHeader>
      <CardContent>
        <Skeleton className="h-9 w-14" />
      </CardContent>
    </Card>
  );
}

// Same layout as MyOverview: four numbers, then the recent posts
export function DashboardSkeleton() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <StatCardSkeleton key={i} />
        ))}
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recent posts</h2>
          <Skeleton className="h-8 w-28" />
        </div>
        <div className="divide-y rounded-2xl border">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="space-y-2 p-4">
              <Skeleton className="h-4 w-3/5" />
              <Skeleton className="h-3 w-32" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
