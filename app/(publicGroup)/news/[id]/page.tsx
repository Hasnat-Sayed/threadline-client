import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { NewsDetails } from "../../_components/news/NewsDetails";
import { NewsDetailsSkeleton } from "../../_components/news/NewsDetailsSkeleton";

const NewsByIdPage = ({ params }: { params: Promise<{ id: string }> }) => {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/news"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeftIcon className="size-4" />
        All news
      </Link>

      <Suspense fallback={<NewsDetailsSkeleton />}>
        <NewsDetails params={params} />
      </Suspense>
    </div>
  );
};

export default NewsByIdPage;
