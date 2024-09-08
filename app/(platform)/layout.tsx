"use client";

import { useState } from "react";

import Sidebar from "@/components/Sidebar";

export default function PlatformLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarWidth, setSidebarWidth] = useState("w-14");

  return (
    <div className="h-screen w-screen">
      <Sidebar setExpandedWidth={setSidebarWidth} />
      <main
        className={`h-[calc(100vh-56px)] overflow-auto transition-all duration-300 ease-in-out lg:h-screen ${
          sidebarWidth === "w-64" ? "lg:pl-64" : "lg:pl-14"
        }`}
      >
        {children}
      </main>
    </div>
  );
}
