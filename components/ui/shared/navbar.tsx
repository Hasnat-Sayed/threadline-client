"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  ChevronDown,
  Command,
  LayoutDashboard,
  LogOut,
  User,
} from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { logout } from "@/service/logout";
import { NavbarProps } from "@/lib/types";
import { ThemeToggle } from "./theme-toggle";

const navItems = [
  { label: "Home", href: "/" },
  { label: "News", href: "/news" },
  { label: "Topics", href: "/topics" },
  { label: "Premium", href: "/premium" },
];

const userMenuItems = [
  { label: "Profile", icon: User, action: "profile" },
  { label: "Dashboard", icon: LayoutDashboard, action: "dashboard" },
];

export function Navbar({ user }: NavbarProps) {
  const router = useRouter();
  const pathname = usePathname();

  const name = user.data?.profile.name ?? "";
  const initials = name
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const handleUserMenuAction = async (action: string) => {

    if (action === "profile") {
      const role = user.data.profile.role;
      if (role === "AUTHOR") router.push("/author-dashboard/profile");
      else if (role === "ADMIN") router.push("/admin-dashboard/profile");
      else router.push("/dashboard/profile");
      return;
    }

     if(action === "dashboard" ){
      if(user.data.profile.role === "USER"){
        router.push("/dashboard")
      }
      else if(user.data.profile.role === "AUTHOR"){
        router.push("/author-dashboard")
      }
      else if(user.data.profile.role === "ADMIN"){
        router.push("/admin-dashboard")
      }

      return;
    }


    if (action === "logout") {
      await logout();
      toast.success("User Logged Out Successfully!");
      router.push("/login");
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 px-4 sm:px-6 md:h-16 md:flex-nowrap lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          aria-label="NextJs Press home"
          className="flex h-16 shrink-0 items-center gap-2.5"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Command aria-hidden="true" className="size-4" />
          </span>
          <span className="text-[15px] font-semibold tracking-tight">
            NextJs Press
          </span>
        </Link>

        {/* Nav Links: mobile-e alada line-e, md theke logo-r pashe */}
        <nav
          aria-label="Main navigation"
          className="order-last -mx-2 flex w-full items-center gap-1 pb-2 md:order-none md:mx-0 md:w-auto md:flex-1 md:pb-0"
        >
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right side */}
        <div className="ml-auto flex shrink-0 items-center gap-2">
          <ThemeToggle />
          {user.success ? (
            <>
              <button
                type="button"
                aria-label="Notifications"
                className="relative hidden size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:inline-flex"
              >
                <Bell aria-hidden="true" className="size-4.5" />
                <span className="absolute right-2 top-2 size-1.5 rounded-full bg-primary" />
              </button>

              <DropdownMenu>
                <DropdownMenuTrigger className="flex cursor-pointer items-center gap-2 rounded-full p-1 pr-2 transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <Avatar className="size-8">
                    <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                      {initials || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden text-sm font-medium sm:inline">
                    {name}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className="hidden size-4 text-muted-foreground sm:block"
                  />
                  <span className="sr-only">Open user menu</span>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-60">
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="font-normal">
                      <span className="block text-sm font-medium text-foreground">
                        {name}
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        {user.data?.profile.email}
                      </span>
                    </DropdownMenuLabel>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuGroup>
                    {userMenuItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <DropdownMenuItem
                          key={item.action}
                          onClick={() => handleUserMenuAction(item.action)}
                        >
                          <Icon />
                          {item.label}
                        </DropdownMenuItem>
                      );
                    })}
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    variant="destructive"
                    onClick={() => handleUserMenuAction("logout")}
                  >
                    <LogOut />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <Link href="/login">
              <Button className="cursor-pointer">Login</Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
