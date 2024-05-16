"use client";

import * as React from "react";

import { SignInButton, UserButton, useUser } from "@clerk/nextjs";
import { AuthLoading, Authenticated, Unauthenticated } from "convex/react";
import Image from "next/image";
import Link from "next/link";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { useIsSubscribed } from "@/lib/hooks/useIsSubscribed";
import { cn } from "@/lib/utils";

import SubscribeButton from "./SubscribeButton";
import { ThemeToggle } from "./ThemeToggle";
import { Skeleton } from "./ui/skeleton";

const topics: { title: string; href: string; description: string }[] = [
  {
    title: "React",
    description: "Component-based UI & hooks",
    href: "/topics/react",
  },
  {
    title: "JavaScript",
    description: "Cover ES6+ features, closures, and event loop intricacies.",
    href: "/topics/javascript",
  },
  {
    title: "TypeScript",
    description: "JavaScript with types",
    href: "/topics/typescript",
  },
  {
    title: "HTML",
    description: "Webpage structure essentials",
    href: "/topics/html",
  },
  {
    title: "CSS",
    description: "Styling & layout basics",
    href: "/topics/css",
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

export default function Header() {
  const { user } = useUser();
  const isSubscribed = useIsSubscribed();

  return (
    <header className="flex justify-between border-b p-1">
      <Link className="flex items-center" href="/">
        <Image
          alt="ReactStudyKit logo"
          src="/logo.png"
          width={32}
          height={32}
        />
        <div>ReactStudyKit </div>
      </Link>
      <div className="flex">
        <NavigationMenu>
          <NavigationMenuList>
            <Authenticated>
              <NavigationMenuItem>
                <Link href="/dashboard" legacyBehavior passHref>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    Dashboard
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </Authenticated>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Topics</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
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
                <Link href="/topics" legacyBehavior passHref>
                  <NavigationMenuLink
                    className={cn(
                      navigationMenuTriggerStyle(),
                      "mb-2 flex w-full justify-end p-4",
                    )}
                  >
                    Go to all Topics -&gt;
                  </NavigationMenuLink>
                </Link>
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
              <Link href="/resources" legacyBehavior passHref>
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                  Resources
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
      <div className="flex items-center space-x-4">
        <Link className="text-md" href="/pricing">
          Pricing
        </Link>
        <ThemeToggle />
        <>
          <Authenticated>
            <span>Logged in as {user?.firstName}</span>
            {!isSubscribed && <SubscribeButton text="Upgrade" />}
            <UserButton afterSignOutUrl="/" />
          </Authenticated>
          <Unauthenticated>
            <SignInButton mode="modal" />
          </Unauthenticated>
          <AuthLoading>
            <div className="flex space-x-4">
              <Skeleton className="h-8 w-[200px]" />
              <Skeleton className="h-8 w-8 rounded-full" />
            </div>
          </AuthLoading>
        </>
      </div>
    </header>
  );
}
