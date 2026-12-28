import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/formatDate";
import { IPost } from "@/lib/types";
import { getPostComments } from "../_actions/getPostComments";
import { ModerateCommentButton } from "./ModerateCommentButton";

// All comments of one post, approved and rejected, newest first
export async function PostComments({ post }: { post: IPost }) {
  const result = await getPostComments(post.id);

  if (!result.success) {
    return (
      <p className="text-sm text-muted-foreground">
        Could not load the comments of this post.
      </p>
    );
  }

  const comments = [...result.data].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  );

  return (
    <ul className="space-y-3">
      {comments.map((comment) => {
        const isApproved = comment.status === "APPROVED";

        return (
          <li key={comment.id} className="space-y-3 rounded-xl border p-4">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="font-medium">
                {comment.authorId === post.authorId
                  ? (post.author?.name ?? "Author")
                  : "Reader"}
              </span>
              <span className="text-xs text-muted-foreground">
                {formatDate(comment.createdAt)}
              </span>
              <Badge variant={isApproved ? "secondary" : "destructive"}>
                {isApproved ? "Approved" : "Rejected"}
              </Badge>
            </div>
            <p className="text-sm break-words whitespace-pre-line">
              {comment.content}
            </p>
            <ModerateCommentButton
              commentId={comment.id}
              isApproved={isApproved}
            />
          </li>
        );
      })}
    </ul>
  );
}
