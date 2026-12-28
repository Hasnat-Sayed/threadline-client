import { CommentItem } from "@/app/(publicGroup)/_components/news/CommentItem";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { getAllPosts } from "../_actions/getAllPosts";
import { getMyComments } from "../_actions/getMyComments";

export async function MyComments() {
  const [result, posts] = await Promise.all([getMyComments(), getAllPosts()]);

  if (!result.success) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        Could not load your comments.
      </p>
    );
  }

  if (result.data.length === 0) {
    return (
      <div className="space-y-4 py-12 text-center">
        <p className="text-muted-foreground">
          You haven&apos;t written any comments yet.
        </p>
        <Link href="/news" className={buttonVariants({ variant: "outline" })}>
          Find a story to discuss
        </Link>
      </div>
    );
  }

  // The comment API only sends the post's id and title. The full post tells us
  // if it is still published, and if it lives under /news or /premium.
  const postById = new Map(posts.map((post) => [post.id, post]));

  return (
    <ul className="max-w-3xl space-y-3">
      {result.data.map((comment) => {
        const post = postById.get(comment.postId);

        return (
          <CommentItem
            key={comment.id}
            comment={comment}
            isMine
            authorLabel={
              post?.status === "PUBLISHED" ? (
                <Link
                  href={`${post.isPremium ? "/premium" : "/news"}/${post.id}`}
                  className="hover:text-primary hover:underline"
                >
                  {comment.post.title}
                </Link>
              ) : (
                comment.post.title
              )
            }
          />
        );
      })}
    </ul>
  );
}
