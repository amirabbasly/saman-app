"use client";

import NavigationBar from "@/interface/components/organisms/NavigationBar";


export default function DashboardLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* محتوای اصلی */}
      <main className="flex-1 pb-16">{children}</main>
      {/* منوی پایین */}
      <NavigationBar />
    </div>
  );
}
