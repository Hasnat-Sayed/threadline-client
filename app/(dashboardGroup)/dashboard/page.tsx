import { Suspense } from "react";
import { DashboardSkeleton } from "../_components/DashboardSkeleton";
import { MyOverview } from "../_components/MyOverview";

export const metadata = { title: "Dashboard" };

const UserDashboardPage = () => {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">A quick look at your posts.</p>
      </div>

      <Suspense fallback={<DashboardSkeleton />}>
        <MyOverview basePath="/dashboard" />
      </Suspense>
    </div>
  );
};

export default UserDashboardPage;
