import { Skeleton } from "@/components/ui/skeleton";
import { ChartCard } from "./charts/ChartCard";
import { StatCardSkeleton } from "./DashboardSkeleton";

const COLUMN_HEIGHTS = ["h-1/4", "h-1/2", "h-1/3", "h-3/4", "h-2/5", "h-4/5"];

function BarListSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="space-y-2.5">
          <div className="flex justify-between">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-5" />
          </div>
          <Skeleton className="h-2 w-full" />
        </div>
      ))}
    </div>
  );
}

// Same layout as AdminOverview, with the same card titles
export function AdminDashboardSkeleton() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <StatCardSkeleton key={i} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <ChartCard
          title="Public posts per month"
          description="Written in the last 6 months"
          className="lg:col-span-3"
        >
          <div>
            <div className="flex h-48 items-end justify-around border-b">
              {COLUMN_HEIGHTS.map((height) => (
                <Skeleton
                  key={height}
                  className={`w-6 rounded-b-none ${height}`}
                />
              ))}
            </div>
            <div className="flex h-7 items-end justify-around">
              {COLUMN_HEIGHTS.map((height) => (
                <Skeleton key={height} className="h-4 w-8" />
              ))}
            </div>
          </div>
        </ChartCard>

        <ChartCard title="Breakdown" className="lg:col-span-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-2 w-full" />
              <Skeleton className="h-4 w-3/5" />
            </div>
          ))}
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard title="Most viewed" description="Public posts, by views">
          <BarListSkeleton />
        </ChartCard>
        <ChartCard title="Top topics" description="Public posts in each topic">
          <BarListSkeleton />
        </ChartCard>
      </div>
    </div>
  );
}
