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
  useSidebar,
} from "@/components/ui/sidebar";
import { ROUTES } from "@/lib/constants";
import { USER_ROLES } from "@/lib/enums";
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
import { useTransition } from "react";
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
  const [isPending, startTransition] = useTransition();
  const pathname = usePathname();
  const router = useRouter();
  const { resetAuthState, user } = useAuth();
  const { setOpenMobile } = useSidebar();

  const isActive = (href: string) => pathname === href;

  const handleLogout = () => {
    startTransition(async () => {
      try {
        await logoutService();
        toast.success("User logged out successfully");
      } catch (error) {
        console.error("error while logging out", error);
      } finally {
        resetAuthState();
        router.replace(ROUTES.auth.login);
      }
    });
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
              {NAV_ITEMS.map(({ label, href, icon: Icon }) => (
                <SidebarMenuItem key={href}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(href)}
                    onClick={() => setOpenMobile(false)}
                  >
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
                {ADMIN_ITEMS.map(({ label, href, icon: Icon }) => (
                  <SidebarMenuItem key={href}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive(href)}
                      onClick={() => setOpenMobile(false)}
                    >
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
              {ACCOUNT_ITEMS.map(({ label, href, icon: Icon }) => (
                <SidebarMenuItem key={href}>
                  <SidebarMenuButton asChild isActive={isActive(href)}>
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
            <SidebarMenuButton onClick={handleLogout} disabled={isPending}>
              <LogOut />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
