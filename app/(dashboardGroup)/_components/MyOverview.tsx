import { formatDate } from "@/lib/formatDate";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { IPost } from "@/lib/types";
import Link from "next/link";
import { getMyPosts } from "../_actions/myPostsActions";
import { StatCard } from "./StatCard";

// basePath: "/dashboard" ba "/author-dashboard"
export async function MyOverview({ basePath }: { basePath: string }) {
  const result = await getMyPosts();

  if (!result.success) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        Could not load your dashboard.
      </p>
    );
  }

  const posts: IPost[] = result.data ?? [];

  const premiumCount = posts.filter((post) => post.isPremium).length;
  const totalViews = posts.reduce((sum, post) => sum + post.views, 0);
  const totalComments = posts.reduce(
    (sum, post) => sum + (post._count?.comments ?? 0),
    0,
  );

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="My posts" value={posts.length} />
        <StatCard label="Premium posts" value={premiumCount} />
        <StatCard label="Total views" value={totalViews} />
        <StatCard label="Comments" value={totalComments} />
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Recent posts</h2>
          <Link
            href={`${basePath}/my-posts`}
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Manage posts
          </Link>
        </div>

        {posts.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            You haven&apos;t created any posts yet.
          </p>
        ) : (
          <ul className="divide-y rounded-2xl border">
            {posts.slice(0, 5).map((post) => (
              <li
                key={post.id}
                className="flex items-center justify-between gap-4 p-4"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{post.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(post.createdAt)} ·{" "}
                    {post.views} {post.views === 1 ? "view" : "views"}
                  </p>
                </div>
                {post.isPremium && <Badge>Premium</Badge>}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
