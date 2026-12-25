import { Suspense } from "react";
import { AuthorNews } from "../../_components/authors/AuthorNews";
import { NewsSkeleton } from "../../_components/news/NewsSkeleton";

const AuthorPage = ({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Suspense fallback={<NewsSkeleton />}>
        <AuthorNews params={params} searchParams={searchParams} />
      </Suspense>
    </div>
  );
};

export default AuthorPage;
