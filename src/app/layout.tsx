import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";

import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";
import { ConfirmDialog } from "@/components/confirmDialog";
import { Nullable } from "@/types/common.types";
import { IUser } from "@/types/auth.types";
import { getMyInfo } from "@/services/user.service";
import { AuthInitiator } from "@/components/authInitiator";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cookies } from "next/headers";
import { COOKIE_KEYS, ErrorTypes } from "@/lib/enums";
import { ApiError } from "@/lib/error";
import { redirect } from "next/navigation";
import { ROUTES } from "@/lib/constants";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Notes",
  description: "A place to share thoughts, ideas, and learnings.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let user: Nullable<IUser> = null;

  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_KEYS.AUTH_TOKEN)?.value;

    if (token) {
      const { data } = await getMyInfo();
      user = data || null;
    }
  } catch (error) {
    console.error("Auth fetch failed in PublicLayout:", error);
  }

  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        inter.variable,
      )}
    >
      <body className="min-h-full flex flex-col">
        <AuthInitiator userData={user} />
        <TooltipProvider>
          <main className="flex flex-col flex-1">{children}</main>
        </TooltipProvider>
        <ConfirmDialog />
        <Toaster
          position="top-right"
          duration={5000}
          closeButton
          theme="light"
          toastOptions={{
            classNames: {
              toast:
                "border rounded-xl shadow-lg text-sm font-medium px-4 py-3 whitespace-pre-wrap",
              success: "!bg-green-50 !border-green-500",
              error: "!bg-red-50 !border-red-500",
              info: "!bg-blue-50 !border-blue-500",
              warning: "!bg-yellow-50 !border-yellow-500",
            },
          }}
        />
      </body>
    </html>
  );
}
