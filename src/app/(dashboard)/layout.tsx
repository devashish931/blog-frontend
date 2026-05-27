import { getMyInfo } from "@/services/user.service";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  try {
    await getMyInfo();
  } catch (error) {
    console.error("Auth fetch failed in PublicLayout:", error);
  }

  return <>{children}</>;
}
