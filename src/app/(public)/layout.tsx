import { Navbar } from "@/components/navbar";

export default async function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar />
      <div className="flex flex-col flex-1">{children}</div>
    </>
  );
}
