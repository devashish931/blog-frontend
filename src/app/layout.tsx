import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";

import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";
import { ConfirmDialog } from "@/components/confirmDialog";
import { ReportDialog } from "@/components/reportDialog";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SITE } from "@/lib/seo";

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
  metadataBase: SITE.url,
  title: { default: SITE.name, template: `%s | ${SITE.name}` },
  description: SITE.description,
  openGraph: { siteName: SITE.name },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
        <TooltipProvider>
          <main className="flex flex-col flex-1">{children}</main>
        </TooltipProvider>
        <ConfirmDialog />
        <ReportDialog />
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
