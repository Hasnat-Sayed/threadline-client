import { getNewsById } from "../../_actions/getNewsById";
import { NewsArticle } from "./NewsArticle";

export async function NewsDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getNewsById(id);

  return <NewsArticle post={post} />;
}
