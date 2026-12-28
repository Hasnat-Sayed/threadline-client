import { Suspense } from "react";
import { AdminDashboardSkeleton } from "../_components/AdminDashboardSkeleton";
import { AdminOverview } from "../_components/AdminOverview";

export const metadata = { title: "Admin Dashboard" };

const AdminDashboardPage = () => {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
        <p className="text-sm text-muted-foreground">Posts, views and comments across the whole site.</p>
      </div>

      <Suspense fallback={<AdminDashboardSkeleton />}>
        <AdminOverview />
      </Suspense>
    </div>
  );
};

export default AdminDashboardPage;
