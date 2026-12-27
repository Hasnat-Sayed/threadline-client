"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem
} from "@/components/ui/sidebar";
import { ISidebarItem, NavbarProps } from "@/lib/types";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { sidebarMenuItems } from "../_config/sidebarMenuItems";

// const navItems = [
//   {
//     label: "My Posts",
//     href: "/dashboard/my-posts",
//     icon: Podcast,
//   },
//   {
//     label: "My Profile",
//     href: "/dashboard/my-profile",
//     icon: Podcast,
//   },
// ];

export default function DashboardSidebar({user} : NavbarProps) {
  const pathname = usePathname();

  // const navItems = sidebarMenuItems.USER;

  let navItems : ISidebarItem[]  = [];

  // When getMe() fails there is no user.data, so ?. prevents a crash
  const role = user.data?.profile?.role;

  if(role === "USER"){
    navItems=sidebarMenuItems.USER
  }else if (role === "AUTHOR") {
     navItems = sidebarMenuItems.AUTHOR;
  }else if (role === "ADMIN") {
     navItems = sidebarMenuItems.ADMIN;
  }

  return (
    <>
    {/* Phones: tabs on top instead of the sidebar */}
    <nav
      aria-label="Dashboard"
      className="flex gap-1 overflow-x-auto border-b px-4 py-2 [scrollbar-width:none] md:hidden"
    >
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={pathname === item.href ? "page" : undefined}
          className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap ${
            pathname === item.href
              ? "bg-secondary text-foreground"
              : "text-muted-foreground"
          }`}
        >
          <item.icon className="size-4" />
          {item.label}
        </Link>
      ))}
    </nav>

    {/* The border is on this div, so the line runs down the whole page */}
    <div className="hidden w-56 shrink-0 border-r pr-4 md:block lg:pr-6">
    <Sidebar
      collapsible="none"
      className="sticky top-16 h-auto w-full bg-transparent pt-10"
    >
      <SidebarContent>
        <SidebarGroup className="p-0">
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
    </div>
    </>
  );
}