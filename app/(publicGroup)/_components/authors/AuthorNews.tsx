import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { IPost } from "@/lib/types";
import { getAuthorNews } from "../../_actions/getAuthorNews";
import { NewsCard } from "../news/NewsCard";
import { NewsPagination } from "../news/NewsPagination";

type AuthorNewsProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function AuthorNews({ params, searchParams }: AuthorNewsProps) {
  const { id } = await params;
  const query = await searchParams;
  const result = await getAuthorNews(id, Number(query.page));

  if (!result.success || !result.data?.length) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        This author has no public posts yet.
      </p>
    );
  }

  const name = result.data[0].author?.name ?? "Unknown";
  const total = result.meta.total;

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Avatar className="size-16">
          <AvatarFallback className="text-lg">
            {name.charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-2xl font-semibold">{name}</h1>
          <p className="text-sm text-muted-foreground">
            {total} public {total === 1 ? "post" : "posts"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {result.data.map((post: IPost) => (
          <NewsCard key={post.id} post={post} />
        ))}
      </div>

      <NewsPagination
        meta={result.meta}
        query={query}
        basePath={`/authors/${id}`}
      />
    </div>
  );
}
