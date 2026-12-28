import { ISidebarItem } from "@/lib/types";
import { FileText, LayoutDashboard, MessageSquare, User } from "lucide-react";

export const AUTHOR_SIDEBAR_ITEMS: ISidebarItem[] = [
    {
        label: "Dashboard",
        href: "/author-dashboard",
        icon: LayoutDashboard
    },
    {
        label: "My Posts",
        href: "/author-dashboard/my-posts",
        icon: FileText
    },
    {
        label: "My Comments",
        href: "/author-dashboard/my-comments",
        icon: MessageSquare
    },
    {
        label: "My Profile",
        href: "/author-dashboard/profile",
        icon: User
    },
]