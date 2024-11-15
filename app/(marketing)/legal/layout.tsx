"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function CompanyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <Header />
      <main className="h-[calc(100vh-56px)] lg:h-screen">{children}</main>
      <Footer />
    </div>
  );
}
