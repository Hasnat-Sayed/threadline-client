"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatDate } from "@/lib/formatDate";
import { INotification } from "@/lib/types";
import { Bell } from "lucide-react";
import Link from "next/link";
import { useSyncExternalStore } from "react";

type NotificationMenuProps = {
  userId: string;
  notifications: INotification[];
};

const subscribe = (onChange: () => void) => {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
};

export function NotificationMenu({
  userId,
  notifications,
}: NotificationMenuProps) {
  // The browser remembers the newest comment this user has already seen.
  // On the server the value is null, so no dot is shown until the page is ready.
  const storageKey = `notifications-seen-${userId}`;
  const seenAt = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(storageKey) ?? "",
    () => null,
  );

  const unreadCount =
    seenAt === null
      ? 0
      : notifications.filter((item) => item.createdAt > seenAt).length;

  const handleOpenChange = (open: boolean) => {
    if (!open || unreadCount === 0) return;

    localStorage.setItem(storageKey, notifications[0].createdAt);
    // "storage" only fires in other tabs, so tell this tab as well
    window.dispatchEvent(new Event("storage"));
  };

  return (
    <DropdownMenu onOpenChange={handleOpenChange}>
      <DropdownMenuTrigger
        aria-label={
          unreadCount > 0
            ? `Notifications, ${unreadCount} new`
            : "Notifications"
        }
        className="relative inline-flex size-9 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <Bell aria-hidden="true" className="size-4.5" />
        {unreadCount > 0 && (
          <span className="absolute top-2 right-2 size-2 rounded-full bg-primary" />
        )}
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-80 max-w-[calc(100vw-2rem)]">
        <DropdownMenuLabel>Notifications</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {notifications.length === 0 ? (
          <p className="px-3 py-6 text-center text-sm text-muted-foreground">
            When someone comments on your posts, you will see it here.
          </p>
        ) : (
          notifications.map((item) => (
            <DropdownMenuItem key={item.id} asChild>
              <Link href={item.href} className="flex-col items-start gap-0.5">
                <span className="line-clamp-2 text-sm">
                  New comment on{" "}
                  <span className="font-medium">{item.postTitle}</span>
                </span>
                <span className="line-clamp-1 text-xs text-muted-foreground">
                  {item.content}
                </span>
                <span className="text-xs text-muted-foreground">
                  {formatDate(item.createdAt)}
                </span>
              </Link>
            </DropdownMenuItem>
          ))
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
