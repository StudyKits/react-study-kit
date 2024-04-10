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
    title: "React Native",
    description: "Mobile component-based UI & hooks",
    href: "/topics/react-native",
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
            <NavigationMenuItem>
              <NavigationMenuTrigger>Try us out</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid gap-3 p-6 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                  <li className="row-span-3">
                    <NavigationMenuLink asChild>
                      <a
                        className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                        href="/"
                      >
                        <div className="relative h-full w-full overflow-hidden">
                          <Image
                            alt="ReactStudyKit logo"
                            src="/logo.png"
                            fill
                            objectFit="contain"
                          />
                        </div>
                        <div className="mb-2 mt-4 text-lg font-medium">
                          ReactStudyKit
                        </div>
                        <p className="text-sm leading-tight text-muted-foreground">
                          A study kit designed to keep your skills sharp.
                        </p>
                      </a>
                    </NavigationMenuLink>
                  </li>
                  <ListItem href="/topics/react" title="React">
                    Build an accessible button component.
                  </ListItem>
                  <ListItem href="/topics/javascript" title="JavaScript">
                    Make a countdown timer.
                  </ListItem>
                  <ListItem href="/resources/guides/resume" title="Guides">
                    Sample our popular resume guide.
                  </ListItem>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link href="/dashboard" legacyBehavior passHref>
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                  Dashboard
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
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
              <Link
                // TODO: replace this string value when the resources page is ready
                href="/"
                legacyBehavior
                passHref
              >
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
