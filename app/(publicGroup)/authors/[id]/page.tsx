import { QuerySuspense } from "@/components/ui/shared/query-suspense";
import { AuthorNews } from "../../_components/authors/AuthorNews";
import { AuthorSkeleton } from "../../_components/authors/AuthorSkeleton";

const AuthorPage = ({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <QuerySuspense searchParams={searchParams} fallback={<AuthorSkeleton />}>
        <AuthorNews params={params} searchParams={searchParams} />
      </QuerySuspense>
    </div>
  );
};

export default AuthorPage;
