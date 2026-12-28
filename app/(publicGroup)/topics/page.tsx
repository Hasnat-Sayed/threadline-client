import { Suspense } from "react";
import { TopicList } from "../_components/topics/TopicList";
import { TopicsSkeleton } from "../_components/topics/TopicsSkeleton";

export const metadata = { title: "Topics" };

const TopicsPage = () => {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <h1 className="text-2xl font-semibold">Topics</h1>
        <p className="text-sm text-muted-foreground">
          Pick a topic to see every public story about it.
        </p>
      </div>
      <Suspense fallback={<TopicsSkeleton />}>
        <TopicList />
      </Suspense>
    </div>
  );
};

export default TopicsPage;
