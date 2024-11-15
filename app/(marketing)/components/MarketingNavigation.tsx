import React from "react";

import { SignInButton, UserButton } from "@clerk/nextjs";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { AuthLoading, Authenticated, Unauthenticated } from "convex/react";
import Link from "next/link";

import { LogoIcon } from "@/components/LogoIcon";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

const topics = [
  {
    title: "React",
    description: "Component-based UI & hooks",
    href: "/library/react",
  },
  {
    title: "JavaScript",
    description: "Cover ES6+ features, closures, and event loop intricacies.",
    href: "/library/javascript",
  },
  {
    title: "TypeScript",
    description: "JavaScript with types",
    href: "/library/typescript",
  },
  {
    title: "HTML",
    description: "Webpage structure essentials",
    href: "/library/html",
  },
  {
    title: "CSS",
    description: "Styling & layout basics",
    href: "/library/css",
  },
];

const games = [
  {
    title: "Find the Bug",
    href: "/games/find-the-bug",
    description:
      "A fun way to learn about topics by spotting the bug in the code.",
  },
  {
    title: "Code Puzzle",
    href: "/games/code-puzzle",
    description:
      "Drag, drop, and master React coding challenges in this addictive puzzle game for developers of all levels.",
  },
];

const communities = [
  {
    title: "Discord",
    href: "https://discord.gg/reactstudykit",
    description: "Engage in real-time conversations",
  },
  {
    title: "Polls",
    href: "/polls",
    description: "Participate in trending polls",
  },
];

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className,
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";

export default function MarketingNavigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="bg-background">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
        aria-label="Global"
      >
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 flex items-center p-1.5">
            <span className="sr-only">ReactStudyKit</span>
            <LogoIcon size={100} />
            <span className="text-lg font-semibold">ReactStudyKit</span>
          </Link>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        <NavigationMenu className="hidden lg:flex lg:gap-x-12">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Topics</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                  {topics.map((topic) => (
                    <ListItem
                      key={topic.title}
                      title={topic.title}
                      href={topic.href}
                    >
                      {topic.description}
                    </ListItem>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link href="/flashcards" legacyBehavior passHref>
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                  Flashcards
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Games</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                  {games.map((game) => (
                    <ListItem
                      key={game.title}
                      title={game.title}
                      href={game.href}
                    >
                      {game.description}
                    </ListItem>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Community</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                  {communities.map((community) => (
                    <ListItem
                      key={community.title}
                      title={community.title}
                      href={community.href}
                    >
                      {community.description}
                    </ListItem>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <Authenticated>
            <UserButton afterSignOutUrl="/" />
          </Authenticated>
          <Unauthenticated>
            <SignInButton mode="modal">
              <Button variant="ghost">Sign in</Button>
            </SignInButton>
          </Unauthenticated>
          <AuthLoading>
            <Skeleton className="h-10 w-10 rounded-full" />
          </AuthLoading>
        </div>
      </nav>
      <div
        className={`lg:hidden ${mobileMenuOpen ? "block" : "hidden"}`}
        role="dialog"
        aria-modal="true"
      >
        <div className="fixed inset-0 z-50" />
        <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-background px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
          <div className="flex items-center justify-between">
            <Link href="/" className="-m-1.5 p-1.5">
              <span className="sr-only">ReactStudyKit</span>
              <LogoIcon size={32} className="h-8 w-auto" />
            </Link>
            <button
              type="button"
              className="-m-2.5 rounded-md p-2.5 text-gray-700"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-500/10">
              <div className="space-y-2 py-6">
                <Link
                  href="/topics"
                  className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                >
                  Topics
                </Link>
                <Link
                  href="/flashcards"
                  className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                >
                  Flashcards
                </Link>
                <Link
                  href="/games"
                  className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                >
                  Games
                </Link>
                <Link
                  href="/community"
                  className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                >
                  Community
                </Link>
              </div>
              <div className="py-6">
                <Authenticated>
                  <UserButton afterSignOutUrl="/" />
                </Authenticated>
                <Unauthenticated>
                  <SignInButton mode="modal">
                    <Button variant="ghost">Sign in</Button>
                  </SignInButton>
                </Unauthenticated>
                <AuthLoading>
                  <Skeleton className="h-10 w-10 rounded-full" />
                </AuthLoading>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
