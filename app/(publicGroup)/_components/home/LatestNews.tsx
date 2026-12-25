import { IPost } from "@/lib/types";
import { getPublicNews } from "../../_actions/getPublicNews";
import { NewsCard } from "../news/NewsCard";
import { SectionHeading } from "./SectionHeading";

export async function LatestNews() {
  const result = await getPublicNews({});

  // Prothom ta "Top story"-te ache, tai porer 3 ta dekhai
  const posts: IPost[] = (result.data ?? []).slice(1, 4);

  if (!posts.length) return null;

  return (
    <section className="space-y-6">
      <SectionHeading title="Latest news" href="/news" linkText="See all news" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <NewsCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}
