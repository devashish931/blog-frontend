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
      <div className="relative w-full">
        <SidebarTrigger className="absolute" />
        <div className="w-full px-8 py-6">{children}</div>
      </div>
    </SidebarProvider>
  );
}
