import { LinkSpinner } from "@/components/ui/shared/link-spinner";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Suspense } from "react";
import { getAllPosts } from "../_actions/getAllPosts";
import { PostCommentsSkeleton } from "./ModerationSkeleton";
import { PostComments } from "./PostComments";

type CommentModerationProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function CommentModeration({
  searchParams,
}: CommentModerationProps) {
  const { post: selectedId } = await searchParams;
  const posts = (await getAllPosts()).filter((post) => post.comments?.length);

  if (posts.length === 0) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        No post has any comments yet.
      </p>
    );
  }

  // No (or an unknown) post in the URL: open the first one
  const selected = posts.find((post) => post.id === selectedId) ?? posts[0];

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[16rem_1fr]">
      <nav aria-label="Posts with comments" className="space-y-1">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/admin-dashboard/comments?post=${post.id}`}
            aria-current={post.id === selected.id ? "true" : undefined}
            className={cn(
              "flex items-start justify-between gap-3 rounded-lg px-3 py-2 text-sm hover:bg-accent",
              post.id === selected.id && "bg-secondary font-medium",
            )}
          >
            <span className="line-clamp-2 min-w-0">{post.title}</span>
            <LinkSpinner>
              <span className="text-muted-foreground tabular-nums">
                {post.comments?.length}
              </span>
            </LinkSpinner>
          </Link>
        ))}
      </nav>

      <section className="min-w-0 space-y-4">
        <h2 className="text-lg font-semibold">{selected.title}</h2>
        {/* The key changes with the post, so the skeleton shows for every new post */}
        <Suspense
          key={selected.id}
          fallback={<PostCommentsSkeleton count={selected.comments?.length} />}
        >
          <PostComments post={selected} />
        </Suspense>
      </section>
    </div>
  );
}
