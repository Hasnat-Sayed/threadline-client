"use client"

import { formatDate } from "@/lib/formatDate";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { IComment } from "@/lib/types";
import { PencilIcon } from "lucide-react";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { updateComment } from "../../_actions/commentActions";
import { DeleteCommentButton } from "./DeleteCommentButton";

type CommentItemProps = {
  comment: IComment;
  authorLabel: string;
  isMine: boolean;
};

export function CommentItem({ comment, authorLabel, isMine }: CommentItemProps) {
  const [editing, setEditing] = useState(false);
  const [pending, startTransition] = useTransition();

  const handleSave = (formData: FormData) => {
    startTransition(async () => {
      const result = await updateComment(comment.id, formData);

      if (result?.success) {
        toast.success("Comment updated");
        setEditing(false);
      } else {
        toast.error(result?.message || "Failed to update comment");
      }
    });
  };

  return (
    <li className="space-y-2 rounded-xl border p-4">
      <div className="flex min-h-8 items-center justify-between gap-3">
        <p className="text-sm font-medium">
          {authorLabel}
          <span className="ml-2 text-xs font-normal text-muted-foreground">
            {formatDate(comment.createdAt)}
          </span>
        </p>
        {isMine && !editing && (
          <div className="flex items-center">
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Edit comment"
              onClick={() => setEditing(true)}
            >
              <PencilIcon />
            </Button>
            <DeleteCommentButton commentId={comment.id} />
          </div>
        )}
      </div>

      {editing ? (
        <form action={handleSave} className="space-y-3">
          <Textarea
            name="content"
            defaultValue={comment.content}
            aria-label="Edit comment"
            required
          />
          <div className="flex gap-2">
            <Button type="submit" size="sm" disabled={pending}>
              {pending ? "Saving..." : "Save"}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={pending}
              onClick={() => setEditing(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      ) : (
        <p className="text-sm break-words whitespace-pre-line">
          {comment.content}
        </p>
      )}
    </li>
  );
}
