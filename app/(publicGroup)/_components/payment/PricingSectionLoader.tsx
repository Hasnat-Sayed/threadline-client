import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

// Same card as PricingSection: plan name, one line of text, three benefits
export function PricingSectionLoader() {
  return (
    <Card className="mx-auto max-w-md">
      <CardHeader>
        <Skeleton className="my-0.5 h-5 w-32" />
        <Skeleton className="my-0.5 h-4 w-48" />
      </CardHeader>
      <CardContent className="space-y-2">
        <Skeleton className="h-5 w-52" />
        <Skeleton className="h-5 w-52" />
        <Skeleton className="h-5 w-56" />
      </CardContent>
    </Card>
  );
}
