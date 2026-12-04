import type { ReactNode } from "react";
import localFont from "next/font/local";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { Toaster } from "@/components/ui/sonner";
import { SERVICE_NAME } from "@/lib/admin-menu";
import "./globals.css";

const pretendard = localFont({
  src: "../public/fonts/PretendardVariable.woff2",
  variable: "--font-pretendard",
  display: "swap",
  weight: "45 920",
});

export const metadata = {
  title: SERVICE_NAME,
  description: `${SERVICE_NAME} - PC 전용 업무용 관리자 페이지`,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko" className={`${pretendard.variable} h-full antialiased`}>
      <body className="min-h-svh bg-gray-100 text-base">
        <div className="mx-auto flex h-svh min-w-(--admin-min-width) max-w-(--admin-max-width) border-x bg-white">
          <AppSidebar />
          <main className="min-w-0 flex-1 overflow-y-auto p-(--admin-content-padding)">
            {children}
          </main>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
