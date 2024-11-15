"use client";

import MarketingNavigation from "../components/MarketingNavigation";

export default function CompanyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <MarketingNavigation />
      <main className="h-[calc(100vh-56px)] lg:h-screen">{children}</main>
    </div>
  );
}
