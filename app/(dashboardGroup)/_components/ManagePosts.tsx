import { getAllPosts } from "../_actions/getAllPosts";
import { getPostStats } from "../_actions/getPostStats";
import { ManagePostsBrowser } from "./ManagePostsBrowser";

export async function ManagePosts() {
  const [posts, stats] = await Promise.all([getAllPosts(), getPostStats()]);

  // The premium API works only for subscribers, even for an admin.
  // The stats count every post, so the difference shows if some are missing.
  const missingCount = stats.success ? stats.data.totalPosts - posts.length : 0;

  return (
    <div className="space-y-6">
      {missingCount > 0 && (
        <p className="rounded-xl bg-muted p-4 text-sm">
          {missingCount} {missingCount === 1 ? "post is" : "posts are"} not in
          this list. Premium posts load only when your own account has an active
          subscription.
        </p>
      )}

      {posts.length === 0 ? (
        <p className="py-12 text-center text-muted-foreground">
          No posts to show.
        </p>
      ) : (
        <ManagePostsBrowser posts={posts} />
      )}
    </div>
  );
}
