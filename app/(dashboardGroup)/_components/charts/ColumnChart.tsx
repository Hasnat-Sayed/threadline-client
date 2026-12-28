export type ChartItem = {
  label: string;
  value: number;
};

// Vertical bars. The tallest value fills the full height, the others follow it.
export function ColumnChart({ items }: { items: ChartItem[] }) {
  const max = Math.max(...items.map((item) => item.value), 1);

  return (
    <ul className="flex flex-1 items-stretch">
      {items.map((item) => (
        <li
          key={item.label}
          className="group flex min-w-0 flex-1 flex-col text-center text-sm"
        >
          <div className="flex h-48 flex-col items-center justify-end gap-1 border-b">
            <span
              className={
                item.value > 0 ? "font-medium" : "text-muted-foreground"
              }
            >
              {item.value}
            </span>
            <span
              aria-hidden="true"
              className="w-6 rounded-t bg-chart-1 transition-opacity group-hover:opacity-80"
              // 85% leaves room for the number above the tallest bar
              style={{ height: `${(item.value / max) * 85}%` }}
            />
          </div>
          <span className="pt-2 text-muted-foreground">{item.label}</span>
        </li>
      ))}
    </ul>
  );
}
