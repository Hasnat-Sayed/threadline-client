import { Suspense } from "react";
import { CommentsSkeleton } from "../../_components/CommentsSkeleton";
import { MyComments } from "../../_components/MyComments";

export const metadata = { title: "My Comments" };

const AuthorMyCommentsPage = () => {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <h1 className="text-2xl font-semibold">My Comments</h1>
        <p className="text-sm text-muted-foreground">
          Every comment you have written. Edit or delete them here.
        </p>
      </div>

      <Suspense fallback={<CommentsSkeleton />}>
        <MyComments />
      </Suspense>
    </div>
  );
};

export default AuthorMyCommentsPage;
