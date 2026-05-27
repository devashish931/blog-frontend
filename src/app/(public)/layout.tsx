import { Navbar } from "@/components/navbar";
import { getMyInfo } from "@/services/user.service";
import { IUser } from "@/types/auth.types";
import { Nullable } from "@/types/common.types";

export default async function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let user: Nullable<IUser> = null;

  try {
    const { data } = await getMyInfo();
    user = data || null;
  } catch (error) {
    console.error("Auth fetch failed in PublicLayout:", error);
  }

  return (
    <>
      <Navbar userData={user} />
      {children}
    </>
  );
}
