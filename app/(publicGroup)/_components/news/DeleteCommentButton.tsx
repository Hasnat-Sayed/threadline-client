"use client"

import { Button } from "@/components/ui/button";
import { Trash2Icon } from "lucide-react";
import { useTransition } from "react";
import { toast } from "sonner";
import { deleteComment } from "../../_actions/commentActions";

export function DeleteCommentButton({ commentId }: { commentId: string }) {
  const [pending, startTransition] = useTransition();

  const handleDelete = () => {
    startTransition(async () => {
      const result = await deleteComment(commentId);

      if (result?.success) {
        toast.success("Comment deleted");
      } else {
        toast.error(result?.message || "Failed to delete comment");
      }
    });
  };

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label="Delete comment"
      disabled={pending}
      onClick={handleDelete}
    >
      <Trash2Icon />
    </Button>
  );
}
