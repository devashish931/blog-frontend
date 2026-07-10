"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { ROUTES } from "@/lib/constants";
import { cookieStore } from "@/lib/cookieStore";
import { COOKIE_KEYS, USER_ROLES } from "@/lib/enums";
import { logoutService } from "@/services/auth.service";
import { useAuth } from "@/store/auth.store";
import {
  BlocksIcon,
  Flag,
  LayoutDashboard,
  LogOut,
  PenLine,
  ScrollText,
  UserRound,
  UsersIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";

const NAV_ITEMS = [
  {
    label: "User Dashboard",
    href: ROUTES.my.dashboard,
    icon: LayoutDashboard,
    exact: true,
  },
  {
    label: "My Blogs",
    href: ROUTES.my.blogs.list,
    icon: ScrollText,
    exact: false,
  },
  {
    label: "New Post",
    href: ROUTES.my.blogs.create,
    icon: PenLine,
    exact: true,
  },
];

const ADMIN_ITEMS = [
  {
    label: "Admin Dashboard",
    href: ROUTES.admin.dashboard,
    icon: LayoutDashboard,
    exact: true,
  },
  {
    label: "All Blogs",
    href: ROUTES.admin.blogs.list,
    icon: ScrollText,
    exact: false,
  },
  {
    label: "Categories",
    href: ROUTES.admin.categories.list,
    icon: BlocksIcon,
    exact: false,
  },
  {
    label: "Users",
    href: ROUTES.admin.users.list,
    icon: UsersIcon,
    exact: false,
  },
  {
    label: "Reported Blogs",
    href: ROUTES.admin.blogs.reported,
    icon: Flag,
    exact: true,
  },
  {
    label: "Reported Users",
    href: ROUTES.admin.users.reported,
    icon: Flag,
    exact: true,
  },
];

const ACCOUNT_ITEMS = [
  {
    label: "Profile",
    href: ROUTES.my.profile.root,
    icon: UserRound,
    exact: false,
  },
];

export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { resetAuthState, user } = useAuth();

  const isActive = (href: string, exact: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  const handleLogout = async () => {
    try {
      await logoutService();
      toast.success("User logged out successfully");
    } catch (error) {
      console.error("error while logging out", error);
    } finally {
      resetAuthState();
      cookieStore.removeItem(COOKIE_KEYS.AUTH_TOKEN);
      cookieStore.removeItem(COOKIE_KEYS.REFRESH_TOKEN);
      router.push(ROUTES.auth.login);
    }
  };

  const isAdminUser = user?.role === USER_ROLES.ADMIN;

  return (
    <Sidebar>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild size="lg">
              <Link href={ROUTES.home}>
                <span className="font-semibold tracking-tight">Blogs</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {NAV_ITEMS.map(({ label, href, icon: Icon, exact }) => (
                <SidebarMenuItem key={href}>
                  <SidebarMenuButton asChild isActive={isActive(href, exact)}>
                    <Link href={href}>
                      <Icon />
                      <span>{label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {isAdminUser && (
          <SidebarGroup>
            <SidebarGroupLabel>Admin</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {ADMIN_ITEMS.map(({ label, href, icon: Icon, exact }) => (
                  <SidebarMenuItem key={href}>
                    <SidebarMenuButton asChild isActive={isActive(href, exact)}>
                      <Link href={href}>
                        <Icon />
                        <span>{label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        <SidebarGroup>
          <SidebarGroupLabel>Account</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {ACCOUNT_ITEMS.map(({ label, href, icon: Icon, exact }) => (
                <SidebarMenuItem key={href}>
                  <SidebarMenuButton asChild isActive={isActive(href, exact)}>
                    <Link href={href}>
                      <Icon />
                      <span>{label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={handleLogout}>
              <LogOut />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
