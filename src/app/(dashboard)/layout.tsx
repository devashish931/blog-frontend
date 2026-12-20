import type { Metadata } from "next";
import { AppSidebar } from "@/components/appSidebar";
import { AuthInitiator } from "@/components/authInitiator";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { getMyInfo } from "@/services/user.service";
import { IUser } from "@/types/auth.types";
import { Nullable } from "@/types/common.types";

export const dynamic = "force-dynamic";

// Private area: keep it out of search results.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let user: Nullable<IUser> = null;

  try {
    const { data } = await getMyInfo();

    user = data || null;
  } catch (error) {
    console.error("Auth fetch failed in DashboardLayout:", error);
  }

  return (
    <SidebarProvider>
      <AuthInitiator userData={user} />
      <AppSidebar />
      <div className="flex flex-col w-full min-h-svh">
        <header className="h-12 flex items-center gap-2 px-4 border-b border-border shrink-0 sticky top-0 z-10 bg-background/80 backdrop-blur-sm">
          <SidebarTrigger />
        </header>
        <div className="flex flex-col flex-1">{children}</div>
      </div>
    </SidebarProvider>
  );
}
