import type { Metadata } from "next";

// Auth pages have no search value: keep them out of results.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col flex-1 items-center justify-center px-4 py-12">
      {children}
    </div>
  );
}
