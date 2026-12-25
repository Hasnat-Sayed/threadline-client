import { formatDate } from "@/lib/formatDate";
import { IPost } from "@/lib/types";
import Link from "next/link";
import { NewsThumbnail } from "../news/NewsThumbnail";

// Shobcheye notun khobor ta boro kore dekhay
export function LeadStory({ post }: { post: IPost }) {
  return (
    <article className="group relative grid grid-cols-1 items-center gap-6 lg:grid-cols-5 lg:gap-10">
      <NewsThumbnail
        src={post.thumbnail}
        alt={post.title}
        className="rounded-2xl lg:col-span-3"
      />
      <div className="min-w-0 space-y-4 wrap-anywhere lg:col-span-2">
        <h3 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
          <Link
            href={`/news/${post.id}`}
            className="group-hover:text-primary after:absolute after:inset-0"
          >
            {post.title}
          </Link>
        </h3>
        <p className="line-clamp-4 text-muted-foreground">{post.content}</p>
        <p className="text-sm text-muted-foreground">
          By {post.author?.name ?? "Unknown"} · {formatDate(post.createdAt)}
        </p>
      </div>
    </article>
  );
}
