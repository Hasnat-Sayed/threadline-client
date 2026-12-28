import { Suspense } from "react";
import { CommentModeration } from "../../_components/CommentModeration";
import { ModerationSkeleton } from "../../_components/ModerationSkeleton";

export const metadata = { title: "Moderate Comments" };

const AdminCommentsPage = ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <h1 className="text-2xl font-semibold">Moderate Comments</h1>
        <p className="text-sm text-muted-foreground">
          Rejected comments are hidden from readers. You can approve them again.
        </p>
      </div>

      <Suspense fallback={<ModerationSkeleton />}>
        <CommentModeration searchParams={searchParams} />
      </Suspense>
    </div>
  );
};

export default AdminCommentsPage;
