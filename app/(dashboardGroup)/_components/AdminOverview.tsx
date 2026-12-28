import { IPost } from "@/lib/types";
import { getAllPosts } from "../_actions/getAllPosts";
import { getPostStats } from "../_actions/getPostStats";
import { BarList } from "./charts/BarList";
import { ChartCard } from "./charts/ChartCard";
import { ColumnChart } from "./charts/ColumnChart";
import { SplitBar } from "./charts/SplitBar";
import { StatCard } from "./StatCard";

const MONTHS_SHOWN = 6;
const TOP_ITEMS = 5;

// "2026-12" for a date, in Bangladesh time
const getMonthKey = (date: Date) =>
  date.toLocaleDateString("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
  });

const getPostsPerMonth = (posts: IPost[]) => {
  const keys = posts.map((post) => getMonthKey(new Date(post.createdAt)));
  const [year, month] = getMonthKey(new Date()).split("-").map(Number);

  return Array.from({ length: MONTHS_SHOWN }).map((_, i) => {
    // The 15th is safe: no time zone can move it into another month
    const date = new Date(Date.UTC(year, month - MONTHS_SHOWN + i, 15));

    return {
      label: date.toLocaleDateString("en-GB", { month: "short" }),
      value: keys.filter((key) => key === getMonthKey(date)).length,
    };
  });
};

const getTopicCounts = (posts: IPost[]) => {
  const counts = new Map<string, number>();

  posts.forEach((post) => {
    new Set(post.tags).forEach((tag) => {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    });
  });

  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
};

export async function AdminOverview() {
  const [result, allPosts] = await Promise.all([getPostStats(), getAllPosts()]);

  if (!result.success) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        Could not load the stats.
      </p>
    );
  }

  const stats = result.data;
  // An admin without a subscription can't load premium posts,
  // so the charts below always use the public ones.
  const posts = allPosts.filter((post) => !post.isPremium);
  const published = posts.filter((post) => post.status === "PUBLISHED");
  const topics = getTopicCounts(published);
  const mostViewed = published
    .filter((post) => post.views > 0)
    .sort((a, b) => b.views - a.views)
    .slice(0, TOP_ITEMS);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total posts" value={stats.totalPosts} />
        <StatCard label="Total views" value={stats.totalPostViews ?? 0} />
        <StatCard label="Total comments" value={stats.totalComments} />
        <StatCard label="Topics" value={topics.length} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <ChartCard
          title="Public posts per month"
          description={`Written in the last ${MONTHS_SHOWN} months`}
          className="lg:col-span-3"
        >
          <ColumnChart items={getPostsPerMonth(posts)} />
        </ChartCard>

        <ChartCard title="Breakdown" className="lg:col-span-2">
          <SplitBar
            title="Post status"
            items={[
              { label: "Published", value: stats.totalPublishedPosts },
              { label: "Draft", value: stats.totalDraftPosts },
              { label: "Archived", value: stats.totalArchivedPosts },
            ]}
          />
          <SplitBar
            title="Who can read"
            items={[
              { label: "Everyone", value: posts.length },
              {
                label: "Premium only",
                value: Math.max(stats.totalPosts - posts.length, 0),
              },
            ]}
          />
          <SplitBar
            title="Comments"
            items={[
              { label: "Approved", value: stats.totalApprovedComments },
              { label: "Rejected", value: stats.totalRejectedComments },
            ]}
          />
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard title="Most viewed" description="Public posts, by views">
          <BarList
            items={mostViewed.map((post) => ({
              label: post.title,
              value: post.views,
              href: `/news/${post.id}`,
            }))}
            emptyText="No views yet."
          />
        </ChartCard>

        <ChartCard title="Top topics" description="Public posts in each topic">
          <BarList
            items={topics.slice(0, TOP_ITEMS).map(([name, count]) => ({
              label: name,
              value: count,
              href: `/news?tags=${encodeURIComponent(name)}`,
            }))}
            emptyText="No topics yet."
          />
        </ChartCard>
      </div>
    </div>
  );
}
