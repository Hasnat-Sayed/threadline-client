"use client"

import { moderateComment } from "@/app/(publicGroup)/_actions/commentActions";
import { Button } from "@/components/ui/button";
import { useTransition } from "react";
import { toast } from "sonner";

type ModerateCommentButtonProps = {
  commentId: string;
  isApproved: boolean;
};

export function ModerateCommentButton({
  commentId,
  isApproved,
}: ModerateCommentButtonProps) {
  const [pending, startTransition] = useTransition();

  const handleClick = () => {
    startTransition(async () => {
      const result = await moderateComment(
        commentId,
        isApproved ? "REJECT" : "APPROVED",
      );

      if (result?.success) {
        toast.success(isApproved ? "Comment rejected" : "Comment approved");
      } else {
        toast.error(result?.message || "Failed to update the comment");
      }
    });
  };

  return (
    <Button
      size="sm"
      variant={isApproved ? "destructive" : "default"}
      disabled={pending}
      onClick={handleClick}
    >
      {isApproved ? "Reject" : "Approve"}
    </Button>
  );
}
