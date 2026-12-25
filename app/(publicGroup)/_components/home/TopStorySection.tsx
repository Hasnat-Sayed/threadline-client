import { getPublicNews } from "../../_actions/getPublicNews";
import { LeadStory } from "./LeadStory";
import { SectionHeading } from "./SectionHeading";

export async function TopStorySection() {
  const result = await getPublicNews({});

  if (!result.success || !result.data?.length) {
    return (
      <p className="py-12 text-center text-muted-foreground">No news found.</p>
    );
  }

  return (
    <section className="space-y-6">
      <SectionHeading title="Top story" />
      <LeadStory post={result.data[0]} />
    </section>
  );
}
