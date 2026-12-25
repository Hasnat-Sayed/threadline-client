import Link from "next/link";
import { getTopics } from "../../_actions/getTopics";
import { SectionHeading } from "./SectionHeading";

export async function PopularTopics() {
  const topics = await getTopics();

  if (!topics.length) return null;

  return (
    <section className="space-y-6">
      <SectionHeading title="Browse by topic" href="/topics" linkText="All topics" />
      <ul className="flex flex-wrap gap-3">
        {topics.slice(0, 10).map((topic) => (
          <li key={topic.name}>
            <Link
              href={`/news?tags=${encodeURIComponent(topic.name)}`}
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary"
            >
              {topic.name}
              <span className="text-muted-foreground tabular-nums">
                {topic.count}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
