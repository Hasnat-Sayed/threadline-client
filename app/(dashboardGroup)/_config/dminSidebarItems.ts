import { ISidebarItem } from "@/lib/types";
import { FileText, LayoutDashboard, MessageSquare, Newspaper, ShieldCheck, User } from "lucide-react";

export const ADMIN_SIDEBAR_ITEMS: ISidebarItem[] = [
    {
        label : "Admin Dashboard",
        href : "/admin-dashboard",
        icon : LayoutDashboard
    },
    {
        label : "Manage Posts",
        href : "/admin-dashboard/posts",
        icon : Newspaper
    },
    {
        label : "Moderate Comments",
        href : "/admin-dashboard/comments",
        icon : ShieldCheck
    },
    {
        label : "My Posts",
        href : "/admin-dashboard/my-posts",
        icon : FileText
    },
    {
        label : "My Comments",
        href : "/admin-dashboard/my-comments",
        icon : MessageSquare
    },
    {
        label : "My Profile",
        href : "/admin-dashboard/profile",
        icon : User
    },
]
