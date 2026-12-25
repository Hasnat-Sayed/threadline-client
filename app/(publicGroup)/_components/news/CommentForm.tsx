"use client"

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useActionState, useEffect } from "react";
import { toast } from "sonner";
import { createComment } from "../../_actions/commentActions";

export function CommentForm({ postId }: { postId: string }) {
  // bind: postId age theke bosiye dei, form shudhu content pathay
  const [state, action, pending] = useActionState(
    createComment.bind(null, postId),
    null,
  );

  useEffect(() => {
    if (!state) return;

    if (state.success) {
      toast.success("Comment added");
    } else {
      toast.error(state.message || "Failed to add comment");
    }
  }, [state]);

  return (
    <form action={action} className="space-y-3">
      <Textarea
        name="content"
        placeholder="Write a comment..."
        aria-label="Write a comment"
        required
      />
      <Button type="submit" disabled={pending}>
        {pending ? "Posting..." : "Post Comment"}
      </Button>
    </form>
  );
}
