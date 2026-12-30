import { Suspense } from "react";
import { ManagePosts } from "../../_components/ManagePosts";
import { ManagePostsSkeleton } from "../../_components/ManagePostsSkeleton";

export const metadata = { title: "Manage Posts" };

const AdminPostsPage = () => {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <h1 className="text-2xl font-semibold">Manage Posts</h1>
        <p className="text-sm text-muted-foreground">
          Every post on the site, from all authors.
        </p>
      </div>

      <Suspense fallback={<ManagePostsSkeleton />}>
        <ManagePosts />
      </Suspense>
    </div>
  );
};

export default AdminPostsPage;
