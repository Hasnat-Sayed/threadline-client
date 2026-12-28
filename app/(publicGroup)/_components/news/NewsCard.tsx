import { formatDate } from "@/lib/formatDate";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { IPost } from "@/lib/types";

import { EyeIcon, MessageSquareIcon, SparklesIcon } from "lucide-react";
import Link from "next/link";
import { NewsThumbnail } from "./NewsThumbnail";

type NewsCardProps = {
    post: IPost
}

export function NewsCard({ post }: NewsCardProps) {
    // Rejected comments are hidden from readers, so they are not counted
    const commentCount =
      post.comments?.filter((comment) => comment.status === "APPROVED").length ??
      post._count?.comments ??
      0;
    const href = post.isPremium ? `/premium/${post.id}` : `/news/${post.id}`;

    return (
      // relative + the link's after:inset-0 make the whole card clickable
      <Card className="group relative h-full gap-4 overflow-hidden pt-0 transition-shadow hover:shadow-md">
        <NewsThumbnail src={post.thumbnail} alt={post.title} />
        <CardHeader>
          <div className="flex flex-wrap items-center gap-1.5">
            {post.isPremium && (
              <Badge variant="default">
                <SparklesIcon data-icon="inline-start" />
                Premium
              </Badge>
            )}
            {post.tags?.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
          <CardTitle className="text-lg">
            <Link
              href={href}
              className="group-hover:text-primary after:absolute after:inset-0"
            >
              {post.title}
            </Link>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col justify-between gap-3">
          <p className="line-clamp-3 whitespace-pre-line text-muted-foreground">
            {post.content}
          </p>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              By {post.author?.name ?? "Unknown"} ·{" "}
              {formatDate(post.createdAt)}
            </span>
            <span className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <EyeIcon aria-label="Views" className="size-3.5" />
                {post.views}
              </span>
              <span className="flex items-center gap-1">
                <MessageSquareIcon aria-label="Comments" className="size-3.5" />
                {commentCount}
              </span>
            </span>
          </div>
        </CardContent>
      </Card>
    );
}
