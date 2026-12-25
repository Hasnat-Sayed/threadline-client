import Link from "next/link";
import { getTopics } from "../../_actions/getTopics";

export async function TopicList() {
  const topics = await getTopics();

  if (!topics.length) {
    return (
      <p className="py-12 text-center text-muted-foreground">No topics yet.</p>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {topics.map((topic) => (
        <li key={topic.name}>
          <Link
            href={`/news?tags=${encodeURIComponent(topic.name)}`}
            className="flex items-center justify-between rounded-xl border p-4 transition-colors hover:border-primary hover:text-primary"
          >
            <span className="font-medium">{topic.name}</span>
            <span className="text-sm text-muted-foreground tabular-nums">
              {topic.count} {topic.count === 1 ? "post" : "posts"}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
