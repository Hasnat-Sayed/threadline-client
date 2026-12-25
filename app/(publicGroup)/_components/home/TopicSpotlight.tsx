import { formatDate } from "@/lib/formatDate";
import { IPost } from "@/lib/types";
import Link from "next/link";
import { getPublicNews } from "../../_actions/getPublicNews";
import { getTopics } from "../../_actions/getTopics";
import { NewsThumbnail } from "../news/NewsThumbnail";
import { SectionHeading } from "./SectionHeading";

// Je topic-e shobcheye beshi post, setar khobor dekhay
export async function TopicSpotlight() {
  const [topic] = await getTopics();

  if (!topic) return null;

  const result = await getPublicNews({ query: { tags: topic.name } });
  const posts: IPost[] = (result.data ?? []).slice(0, 4);

  if (!posts.length) return null;

  return (
    <section className="space-y-6">
      <SectionHeading
        title={`In focus: ${topic.name}`}
        href={`/news?tags=${encodeURIComponent(topic.name)}`}
        linkText="See more"
      />
      <div className="grid gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <article key={post.id} className="group relative flex gap-4">
            <NewsThumbnail
              src={post.thumbnail}
              alt={post.title}
              className="w-32 shrink-0 self-start rounded-xl sm:w-44"
            />
            <div className="min-w-0 space-y-1">
              <h3 className="font-medium">
                <Link
                  href={`/news/${post.id}`}
                  className="group-hover:text-primary after:absolute after:inset-0"
                >
                  {post.title}
                </Link>
              </h3>
              <p className="text-sm text-muted-foreground">
                {formatDate(post.createdAt)}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
