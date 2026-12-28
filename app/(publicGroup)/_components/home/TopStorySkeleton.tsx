import { Skeleton } from "@/components/ui/skeleton";
import { SectionHeading } from "./SectionHeading";

// Same layout as LeadStory: big image, with the title and text beside it
export function TopStorySkeleton() {
  return (
    <section className="space-y-6">
      <SectionHeading title="Top story" />
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-5 lg:gap-10">
        <Skeleton className="aspect-video w-full rounded-2xl lg:col-span-3" />
        <div className="space-y-4 lg:col-span-2">
          <div className="space-y-2">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-3/4" />
          </div>
          <div className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
          <Skeleton className="h-4 w-48" />
        </div>
      </div>
    </section>
  );
}
