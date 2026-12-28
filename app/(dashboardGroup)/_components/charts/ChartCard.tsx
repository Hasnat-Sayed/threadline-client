import { cn } from "@/lib/utils";
import { ReactNode } from "react";

type ChartCardProps = {
  title: string;
  description?: string;
  className?: string;
  children: ReactNode;
};

export function ChartCard({
  title,
  description,
  className,
  children,
}: ChartCardProps) {
  return (
    <section
      className={cn(
        "flex min-w-0 flex-col gap-6 rounded-2xl border bg-card p-6",
        className,
      )}
    >
      <div>
        <h2 className="font-semibold">{title}</h2>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {children}
    </section>
  );
}
