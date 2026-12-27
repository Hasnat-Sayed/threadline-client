import { Navbar } from "@/components/ui/shared/navbar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { NotificationBell } from "@/components/ui/shared/notification-bell";
import { getMe } from "@/service/getMe";
import React, { Suspense } from "react";
import DashboardSidebar from "./_components/DashboardSidebar";

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
  const user = await getMe();
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        user={user}
        bell={
          user.success && (
            <Suspense fallback={<span className="size-9" />}>
              <NotificationBell userId={user.data.profile.id} />
            </Suspense>
          )
        }
      />
      <SidebarProvider className="min-h-0 flex-1">
        {/* Same width and left padding as the navbar, so the sidebar starts under the logo.
            The pages add their own right padding. */}
        <div className="mx-auto flex w-full max-w-7xl min-w-0 flex-col md:flex-row md:pl-6 lg:pl-8">
          <DashboardSidebar user={user} />
          <main className="flex-1 min-w-0">{children}</main>
        </div>
      </SidebarProvider>
    </div>
  );
};

export default DashboardLayout;
