"use client";
import SideBar from "@/components/sideBar";
import { SessionProvider } from "next-auth/react";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SessionProvider>
      <div className="flex justify-center items-center">
        <div className="max-w-80 w-80 h-screen">
          <SideBar />
        </div>
        <div className="max-w-full w-full">{children}</div>
      </div>
    </SessionProvider>
  );
}
