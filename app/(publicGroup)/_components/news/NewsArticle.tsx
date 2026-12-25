import { formatDate } from "@/lib/formatDate";
import { Badge } from "@/components/ui/badge";
import { IPost } from "@/lib/types";
import { ClockIcon, EyeIcon, SparklesIcon } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { ArticleText } from "./ArticleText";
import { CommentSection } from "./CommentSection";
import { NewsThumbnail } from "./NewsThumbnail";
import { RelatedNews } from "./RelatedNews";

// Manush minute-e pray 200 word pore
const getReadingMinutes = (content: string) =>
  Math.max(1, Math.round(content.trim().split(/\s+/).length / 200));

// Public ar premium, dui dhoroner post-er details ekhane dekhay
export function NewsArticle({ post }: { post: IPost }) {
  const listPath = post.isPremium ? "/premium" : "/news";

  return (
    <article className="space-y-8">
      <header className="space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {post.isPremium && (
            <Badge>
              <SparklesIcon data-icon="inline-start" />
              Premium
            </Badge>
          )}
          {post.tags.map((tag) => (
            <Badge key={tag} variant="secondary" asChild>
              <Link href={`${listPath}?tags=${encodeURIComponent(tag)}`}>
                {tag}
              </Link>
            </Badge>
          ))}
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {post.title}
        </h1>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
          <span>
            By{" "}
            <Link
              href={`/authors/${post.authorId}`}
              className="font-medium text-foreground hover:underline"
            >
              {post.author?.name ?? "Unknown"}
            </Link>{" "}
            · {formatDate(post.createdAt)}
          </span>
          <span className="flex items-center gap-1">
            <ClockIcon className="size-4" />
            {getReadingMinutes(post.content)} min read
          </span>
          <span className="flex items-center gap-1">
            <EyeIcon className="size-4" />
            {post.views} {post.views === 1 ? "view" : "views"}
          </span>
        </div>
      </header>

      {post.thumbnail && (
        <NewsThumbnail
          src={post.thumbnail}
          alt={post.title}
          className="rounded-2xl"
        />
      )}

      <ArticleText content={post.content} />

      <CommentSection post={post} />

      <Suspense>
        <RelatedNews post={post} />
      </Suspense>
    </article>
  );
}
