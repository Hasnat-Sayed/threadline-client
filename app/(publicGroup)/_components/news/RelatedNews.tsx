import { IPost } from "@/lib/types";
import { getPublicNews } from "../../_actions/getPublicNews";
import { NewsCard } from "./NewsCard";

// Ek-i tag-er onno post dekhay. Na pele kichui dekhay na.
export async function RelatedNews({ post }: { post: IPost }) {
  if (!post.tags.length) return null;

  const result = await getPublicNews({ query: { tags: post.tags[0] } });
  const related: IPost[] = (result.data ?? [])
    .filter((item: IPost) => item.id !== post.id)
    .slice(0, 2);

  if (!related.length) return null;

  return (
    <section className="space-y-6 border-t pt-8">
      <h2 className="text-xl font-semibold">Related news</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {related.map((item) => (
          <NewsCard key={item.id} post={item} />
        ))}
      </div>
    </section>
  );
}
