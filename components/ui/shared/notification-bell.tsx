import { getNotifications } from "@/service/getNotifications";
import { NotificationMenu } from "./notification-menu";

// Loads the data on the server, then NotificationMenu shows it in the browser
export async function NotificationBell({ userId }: { userId: string }) {
  const notifications = await getNotifications();

  return <NotificationMenu userId={userId} notifications={notifications} />;
}
