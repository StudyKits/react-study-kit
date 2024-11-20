"use client";

import React, { useState } from "react";

import { SignInButton, UserButton } from "@clerk/nextjs";
import { AuthLoading, Authenticated, Unauthenticated } from "convex/react";
import { Menu } from "lucide-react";
import Link from "next/link";

import { LogoIcon } from "@/components/LogoIcon";
import { ThemeToggle } from "@/components/ThemeToggle";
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
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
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
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8">
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 flex items-center p-1.5">
            <LogoIcon size={50} />
            <span className="ml-2 text-lg font-semibold text-foreground">
              ReactStudyKit
            </span>
          </Link>
        </div>
        <div className="flex lg:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="flex w-[300px] flex-col sm:w-[400px]"
            >
              <SheetHeader>
                <SheetTitle>
                  <Link
                    href="/"
                    className="flex items-center"
                    onClick={() => setOpen(false)}
                  >
                    <LogoIcon size={100} />
                    <span className="ml-2 text-lg font-semibold text-foreground">
                      ReactStudyKit
                    </span>
                  </Link>
                </SheetTitle>
              </SheetHeader>
              <div className="mt-6 flex-grow overflow-y-auto">
                <div className="space-y-2">
                  {[...topics, ...games, ...communities].map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      className="block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-foreground hover:bg-accent hover:text-accent-foreground"
                      onClick={() => setOpen(false)}
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="mt-auto py-6">
                <Authenticated>
                  <UserButton afterSignOutUrl="/" />
                </Authenticated>
                <Unauthenticated>
                  <SignInButton mode="modal">
                    <Button variant="outline" className="w-full">
                      Sign in
                    </Button>
                  </SignInButton>
                </Unauthenticated>
                <AuthLoading>
                  <Skeleton className="h-10 w-full" />
                </AuthLoading>
              </div>
            </SheetContent>
          </Sheet>
        </div>
        <NavigationMenu className="hidden lg:flex">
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
              <Link href="/resources/cheat-sheets" legacyBehavior passHref>
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                  Cheat Sheets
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
        <div className="hidden gap-2 lg:flex lg:flex-1 lg:justify-end">
          <ThemeToggle />
          <Authenticated>
            <UserButton />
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
    </header>
  );
}
