import { cookies } from "next/headers";

import AppBreadcrumbs from "@/components/AppBreadcrumbs";
import { AppSidebar } from "@/components/AppSidebar";
import { AppTimer } from "@/components/AppTimer";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

export default async function PlatformLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get("sidebar:state")?.value === "true";

  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <AppSidebar />
      <SidebarInset>
        <header className="sticky top-0 flex h-16 shrink-0 items-center justify-between gap-2 border-b bg-background px-4">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <AppBreadcrumbs />
          </div>
          <AppTimer />
        </header>
        <div className="h-[calc(100vh-64px)] w-full overflow-auto">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
