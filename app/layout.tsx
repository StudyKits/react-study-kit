import type { Metadata, Viewport } from "next";
import dynamic from "next/dynamic";

import { TimerProvider } from "@/components/AppTimerContext";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn, constructMetadata } from "@/lib/utils";
import { ConvexClientProvider } from "@/providers/convex-client-provider";
import { PHProvider } from "@/providers/posthog-client-provider";
import { ThemeProvider } from "@/providers/theme-provider";

import "./globals.css";

export const metadata: Metadata = constructMetadata({});

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
};

const PostHogPageView = dynamic(() => import("@/providers/posthog-pageview"), {
  ssr: false,
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <PHProvider>
        <body
          className={cn(
            "mx-auto min-h-screen w-full scroll-smooth bg-background antialiased",
          )}
        >
          <PostHogPageView />
          <ConvexClientProvider>
            <Toaster closeButton richColors position="bottom-right" />
            <ThemeProvider
              attribute="class"
              defaultTheme="dark"
              enableSystem={false}
            >
              <TooltipProvider>
                <TimerProvider>{children}</TimerProvider>
              </TooltipProvider>
            </ThemeProvider>
          </ConvexClientProvider>
        </body>
      </PHProvider>
    </html>
  );
}
