import { getSiteStats } from "../../_actions/getSiteStats";

export async function SiteStats() {
  const result = await getSiteStats();

  if (!result.success) return null;

  const stats = [
    { label: "Stories published", value: result.data.totalPublishedPosts },
    { label: "Story views", value: result.data.totalPostViews ?? 0 },
    { label: "Reader comments", value: result.data.totalApprovedComments },
  ];

  return (
    <section aria-label="Site numbers" className="border-y py-10">
      <dl className="grid grid-cols-3 gap-4 text-center">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse justify-end gap-1">
            <dt className="text-sm text-muted-foreground">{stat.label}</dt>
            <dd className="text-3xl font-semibold tabular-nums sm:text-4xl">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
