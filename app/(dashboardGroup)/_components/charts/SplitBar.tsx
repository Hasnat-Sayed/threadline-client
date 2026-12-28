import { cn } from "@/lib/utils";
import { ChartItem } from "./ColumnChart";

// Fixed order, so "Published" is always the same color
const COLORS = ["bg-chart-1", "bg-chart-2", "bg-chart-3"];

type SplitBarProps = {
  title: string;
  items: ChartItem[];
};

// One bar cut into parts, to show how a total is divided
export function SplitBar({ title, items }: SplitBarProps) {
  const total = items.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="space-y-2.5 text-sm">
      <h3 className="font-medium">{title}</h3>

      <div
        aria-hidden="true"
        className="flex h-2 gap-0.5 overflow-hidden rounded-full"
      >
        {total === 0 && <span className="flex-1 bg-muted" />}
        {items.map(
          (item, i) =>
            item.value > 0 && (
              <span
                key={item.label}
                className={COLORS[i]}
                style={{ flexGrow: item.value }}
              />
            ),
        )}
      </div>

      <ul className="flex flex-wrap gap-x-4 gap-y-1">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className={cn("size-2 rounded-full", COLORS[i])}
            />
            <span className="text-muted-foreground">{item.label}</span>
            <span className="font-medium">{item.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
