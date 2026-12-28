import { buttonVariants } from "@/components/ui/button";
import { IPost } from "@/lib/types";
import { getMe } from "@/service/getMe";
import Link from "next/link";
import { CommentForm } from "./CommentForm";
import { CommentItem } from "./CommentItem";

export async function CommentSection({ post }: { post: IPost }) {
  const user = await getMe();
  const userId = user.success ? user.data?.profile?.id : undefined;
  // The premium API also sends rejected comments, so hide them here
  const comments = (post.comments ?? []).filter(
    (comment) => comment.status === "APPROVED",
  );

  // The backend sends only the authorId with a comment, not the name
  const getAuthorLabel = (authorId: string) => {
    if (authorId === userId) return "You";
    if (authorId === post.authorId) return post.author?.name ?? "Author";
    return "Reader";
  };

  return (
    <section className="space-y-6 border-t pt-8">
      <h2 className="text-xl font-semibold">Comments ({comments.length})</h2>

      {userId ? (
        <CommentForm postId={post.id} />
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-muted p-4">
          <p className="text-sm text-muted-foreground">
            Log in to join the conversation.
          </p>
          <Link
            href={`/login?redirectTo=${post.isPremium ? "/premium" : "/news"}/${post.id}`}
            className={buttonVariants({ size: "sm" })}
          >
            Login
          </Link>
        </div>
      )}

      {comments.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No comments yet. Be the first to write one.
        </p>
      ) : (
        <ul className="space-y-3">
          {comments.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              authorLabel={getAuthorLabel(comment.authorId)}
              isMine={comment.authorId === userId}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
