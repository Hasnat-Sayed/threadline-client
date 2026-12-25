import { formatDate } from "@/lib/formatDate";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { IPost } from "@/lib/types";
import { MessageSquareIcon, SparklesIcon } from "lucide-react";
import { DeletePostDialog } from "./DeletePostDialog";
import { PostFormDialog } from "./PostFormDialog";

type MyPostCardProps = {
    post: IPost;
}

export function MyPostCard({ post }: MyPostCardProps) {
    const commentCount = post._count?.comments ?? post.comments?.length ?? 0;

    return (
        <Card className="h-full">
            <CardHeader>
                <div className="flex flex-wrap items-center gap-1.5">
                    <Badge variant="outline">{post.status}</Badge>
                    {
                        post.isPremium && (
                            <Badge>
                                <SparklesIcon data-icon="inline-start" />
                                Premium
                            </Badge>
                        )
                    }
                </div>
                <CardTitle className="text-lg">{post.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between gap-3">
                <p className="line-clamp-3 whitespace-pre-line text-muted-foreground">
                    {post.content}
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{formatDate(post.createdAt)}</span>
                    <span className="flex items-center gap-1">
                        <MessageSquareIcon className="size-3.5" />
                        {commentCount}
                    </span>
                </div>
            </CardContent>
            <CardFooter className="flex items-center justify-end gap-2">
                <PostFormDialog mode="edit" post={post} />
                <DeletePostDialog postId={post.id} title={post.title} />
            </CardFooter>
        </Card>
    )
}