
import { Footer } from "@/components/ui/shared/footer";
import { Navbar } from "@/components/ui/shared/navbar";
import { NotificationBell } from "@/components/ui/shared/notification-bell";
import { getMe } from "@/service/getMe";
import { Suspense } from "react";

const PublicGroupLayout = async (
    {
        children
    } : {
        children: React.ReactNode
    }
) => {
    const user = await getMe();
  return (
    <div className="flex min-h-screen flex-col">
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
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}

export default PublicGroupLayout