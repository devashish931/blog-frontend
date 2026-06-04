import { AppSidebar } from "@/components/appSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SidebarProvider>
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
