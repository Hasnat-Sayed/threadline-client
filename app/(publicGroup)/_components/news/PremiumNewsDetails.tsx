import { getPremiumNewsById } from "../../_actions/getPremiumNewsById";
import { NewsArticle } from "./NewsArticle";

export async function PremiumNewsDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPremiumNewsById(id);

  return <NewsArticle post={post} />;
}
