"use client";

import CombinedNavigation from "@/components/CombinedNavigation";

export default function CompanyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <CombinedNavigation />
      <main className="h-[calc(100vh-56px)] lg:h-screen">{children}</main>
    </div>
  );
}
