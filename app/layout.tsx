import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { TimerProvider } from "@/components/AppTimerContext";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { ConvexClientProvider } from "@/providers/convex-client-provider";
import { PHProvider } from "@/providers/posthog-client-provider";
import { ThemeProvider } from "@/providers/theme-provider";

import "github-markdown-css/github-markdown-dark.css";
import "highlight.js/styles/github-dark.css";
import "../styles/syntax-highlighting.css";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  applicationName: "ReactStudyKit",
  category: "technology",
  creator: "Hemesh Patel",
  description: siteConfig.description,
  icons: [{ url: "/logo.png", href: "/logo.png" }],
  keywords: [
    "Next.js",
    "React",
    "JavaScript",
    "ReactStudyKit",
    "Study",
    "CSS",
    "HTML",
    "Tailwind",
    "Flashcards",
    "Games",
    "Puzzles",
    "Community",
    "Resources",
    "Guides",
    "Frontend Engineer",
    "Resources",
    "Developer",
    "Engineer",
    "Web developer",
  ],
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: "https://reactstudykit.com",
    siteName: "ReactStudyKit",
    images: [
      {
        url: "https://reactstudykit.com/logo.png", // Must be an absolute URL
        width: 800,
        height: 600,
      },
      {
        url: "https://reactstudykit.com/logo.png", // Must be an absolute URL
        width: 1800,
        height: 1600,
        alt: "My custom alt",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  title: { default: siteConfig.name, template: `%s | ${siteConfig.name}` },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <PHProvider>
        <body className={cn(inter.className)}>
          <ConvexClientProvider>
            <Toaster
              closeButton
              richColors
              position="bottom-right"
              toastOptions={
                {
                  //  unstyled: false,
                  // classNames: {
                  //   description: "text-secondary",
                  //   actionButton: "bg-zinc-400",
                  //   cancelButton: "bg-orange-400",
                  // },
                }
              }
            />
            <ThemeProvider
              attribute="class"
              defaultTheme="dark"
              enableSystem
              disableTransitionOnChange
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
