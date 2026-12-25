import { IPost } from "@/lib/types";
import Link from "next/link";
import { getPublicNews } from "../../_actions/getPublicNews";
import { SectionHeading } from "./SectionHeading";

const mostReadQuery = { sortBy: "views", sortOrder: "desc" };

export async function MostRead() {
  const result = await getPublicNews({ query: mostReadQuery });
  const posts: IPost[] = result.data ?? [];

  if (!posts.length) return null;

  return (
    <section className="space-y-6">
      <SectionHeading
        title="Most read"
        href="/news?sortBy=views&sortOrder=desc"
        linkText="See the full list"
      />
      <ol className="grid gap-x-10 sm:grid-cols-2">
        {posts.map((post, i) => (
          <li key={post.id} className="flex gap-4 border-t py-4">
            <span className="w-8 shrink-0 text-2xl font-semibold text-primary tabular-nums">
              {i + 1}
            </span>
            <div className="min-w-0 space-y-1">
              <Link
                href={`/news/${post.id}`}
                className="font-medium hover:text-primary hover:underline"
              >
                {post.title}
              </Link>
              <p className="text-sm text-muted-foreground">
                {post.views} {post.views === 1 ? "view" : "views"}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
