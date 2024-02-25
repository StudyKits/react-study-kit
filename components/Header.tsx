"use client";

import * as React from "react";

import {
  SignInButton,
  SignedIn,
  SignedOut,
  UserButton,
  useUser,
} from "@clerk/nextjs";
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
import { cn } from "@/lib/utils";

import { ThemeToggle } from "./ThemeToggle";
import { Skeleton } from "./ui/skeleton";

const study: { title: string; href: string; description: string }[] = [
  {
    title: "React",
    description: "Component-based UI & hooks",
    href: "/questions/react",
  },
  {
    title: "React Native",
    description: "Mobile component-based UI & hooks",
    href: "/questions/react-native",
  },
  {
    title: "JavaScript",
    description: "Cover ES6+ features, closures, and event loop intricacies.",
    href: "/questions/javascript",
  },
  {
    title: "TypeScript",
    description: "JavaScript with types",
    href: "/questions/typescript",
  },
  {
    title: "HTML",
    description: "Webpage structure essentials",
    href: "/questions/html",
  },
  {
    title: "CSS",
    description: "Styling & layout basics",
    href: "/questions/css",
  },
];

export default function Header() {
  const { isSignedIn, user, isLoaded } = useUser();

  return (
    <header className="flex justify-between border-b p-1">
      <div className="flex items-center">
        <Image
          alt="ReactStudyKit logo"
          src="/logo.png"
          width={32}
          height={32}
        />
        <div>ReactStudyKit </div>
      </div>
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
                  <ListItem href="/study/react" title="React">
                    Build an accessible button component.
                  </ListItem>
                  <ListItem href="/study/javascript" title="JavaScript">
                    Make a countdown timer.
                  </ListItem>
                  <ListItem href="/resources/guides/resume" title="Guides">
                    Sample our popular resume guide.
                  </ListItem>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Study Questions</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
                  {study.map((component) => (
                    <ListItem
                      key={component.title}
                      title={component.title}
                      href={component.href}
                    >
                      {component.description}
                    </ListItem>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link href="/resources/guides" legacyBehavior passHref>
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                  Guides
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
      <div className="flex items-center space-x-4">
        {!isSignedIn && (
          <Link className="text-md" href="/pricing">
            Pricing
          </Link>
        )}
        <ThemeToggle />
        <SignedOut>
          <SignInButton />
        </SignedOut>
        <SignedIn>
          {isLoaded ? (
            <UserButton afterSignOutUrl="/" />
          ) : (
            <Skeleton className="h-8 w-8 rounded-full" />
          )}
        </SignedIn>
      </div>
    </header>
  );
}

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
