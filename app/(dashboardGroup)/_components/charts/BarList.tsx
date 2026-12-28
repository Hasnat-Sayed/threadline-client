import Link from "next/link";
import { ChartItem } from "./ColumnChart";

type BarListProps = {
  items: (ChartItem & { href: string })[];
  emptyText: string;
};

// Horizontal bars, best for long names such as post titles
export function BarList({ items, emptyText }: BarListProps) {
  if (items.length === 0) {
    return <p className="text-sm text-muted-foreground">{emptyText}</p>;
  }

  const max = Math.max(...items.map((item) => item.value), 1);

  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item.href} className="group space-y-1.5 text-sm">
          <div className="flex items-baseline justify-between gap-4">
            <Link
              href={item.href}
              className="min-w-0 truncate hover:text-primary hover:underline"
            >
              {item.label}
            </Link>
            <span className="font-medium tabular-nums">{item.value}</span>
          </div>
          <div
            aria-hidden="true"
            className="h-2 rounded-r bg-chart-1 transition-opacity group-hover:opacity-80"
            style={{ width: `${(item.value / max) * 100}%` }}
          />
        </li>
      ))}
    </ul>
  );
}
