import { getPostStats } from "../_actions/getPostStats";
import { StatCard } from "./StatCard";

export async function AdminOverview() {
  const result = await getPostStats();

  if (!result.success) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        Could not load the stats.
      </p>
    );
  }

  const stats = result.data;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard label="Total posts" value={stats.totalPosts} />
      <StatCard label="Published" value={stats.totalPublishedPosts} />
      <StatCard label="Drafts" value={stats.totalDraftPosts} />
      <StatCard label="Archived" value={stats.totalArchivedPosts} />
      <StatCard label="Total views" value={stats.totalPostViews ?? 0} />
      <StatCard label="Total comments" value={stats.totalComments} />
      <StatCard label="Approved comments" value={stats.totalApprovedComments} />
      <StatCard label="Rejected comments" value={stats.totalRejectedComments} />
    </div>
  );
}
