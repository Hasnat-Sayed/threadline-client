"use client"

import { NewsThumbnail } from "@/app/(publicGroup)/_components/news/NewsThumbnail";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/formatDate";
import { IPost, IPostStatus } from "@/lib/types";
import { cn } from "@/lib/utils";
import { EyeIcon, LoaderCircleIcon, MessageSquareIcon, SparklesIcon, StarIcon } from "lucide-react";
import Link from "next/link";
import { useOptimistic, useTransition } from "react";
import { toast } from "sonner";
import { changePostFeatured, changePostStatus } from "../_actions/managePostActions";
import { DeletePostDialog } from "./DeletePostDialog";
import { PostFormDialog } from "./PostFormDialog";

export function ManagePostRow({ post }: { post: IPost }) {
  const [pending, startTransition] = useTransition();
  // Shows the new value right away. If saving fails, React puts the old one back.
  const [shown, setShown] = useOptimistic({
    status: post.status,
    isFeatured: post.isFeatured,
  });
  const commentCount = post._count?.comments ?? post.comments?.length ?? 0;

  const handleStatusChange = (status: IPostStatus) => {
    startTransition(async () => {
      setShown({ ...shown, status });
      const result = await changePostStatus(post.id, status);

      if (result.success) {
        toast.success(`Post is now ${status.toLowerCase()}`);
      } else {
        toast.error(result.message);
      }
    });
  };

  const handleFeaturedChange = () => {
    const isFeatured = !post.isFeatured;

    startTransition(async () => {
      setShown({ ...shown, isFeatured });
      const result = await changePostFeatured(post.id, isFeatured);

      if (result.success) {
        toast.success(
          isFeatured ? "Added to featured" : "Removed from featured",
        );
      } else {
        toast.error(result.message);
      }
    });
  };

  return (
    <li className="flex flex-col gap-4 p-4 lg:flex-row lg:items-center">
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <NewsThumbnail
          src={post.thumbnail}
          alt=""
          className="w-24 shrink-0 rounded-lg"
        />
        <div className="min-w-0 space-y-1">
          <div className="flex items-start gap-2">
            {post.status === "PUBLISHED" ? (
              <Link
                href={`${post.isPremium ? "/premium" : "/news"}/${post.id}`}
                className="line-clamp-2 text-sm font-medium hover:text-primary hover:underline"
              >
                {post.title}
              </Link>
            ) : (
              <p className="line-clamp-2 text-sm font-medium">{post.title}</p>
            )}
            {post.isPremium && (
              <Badge>
                <SparklesIcon data-icon="inline-start" />
                Premium
              </Badge>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            <span>By {post.author?.name ?? "Unknown"}</span>
            <span>{formatDate(post.createdAt)}</span>
            <span className="flex items-center gap-1">
              <EyeIcon aria-label="Views" className="size-3.5" />
              {post.views}
            </span>
            <span className="flex items-center gap-1">
              <MessageSquareIcon aria-label="Comments" className="size-3.5" />
              {commentCount}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <LoaderCircleIcon
          aria-hidden="true"
          className={cn(
            "order-last size-4 animate-spin text-primary lg:order-none",
            !pending && "invisible",
          )}
        />
        <select
          value={shown.status}
          disabled={pending}
          onChange={(e) => handleStatusChange(e.target.value as IPostStatus)}
          aria-label={`Status of ${post.title}`}
          className="h-8 rounded-3xl border border-input bg-background px-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
        >
          <option value="PUBLISHED">Published</option>
          <option value="DRAFT">Draft</option>
          <option value="ARCHIVED">Archived</option>
        </select>
        <Button
          variant="outline"
          size="icon-sm"
          disabled={pending}
          aria-pressed={shown.isFeatured}
          aria-label="Featured"
          title={shown.isFeatured ? "Remove from featured" : "Add to featured"}
          onClick={handleFeaturedChange}
        >
          <StarIcon
            className={cn(shown.isFeatured && "fill-primary text-primary")}
          />
        </Button>
        <PostFormDialog mode="edit" post={post} />
        <DeletePostDialog postId={post.id} title={post.title} />
      </div>
    </li>
  );
}
