"use client";

import React, { useState } from "react";

import { SignInButton, UserButton } from "@clerk/nextjs";
import { Dialog, DialogPanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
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
import { useCurrentUser } from "@/lib/hooks/useCurrentUser";
import { topicsHeader } from "@/lib/types";
import { cn } from "@/lib/utils";

import SVGIcon from "./SVGIcon";
import { Button } from "./ui/button";
import { Skeleton } from "./ui/skeleton";

const topics: topicsHeader[] = [
  {
    title: "React",
    description: "Component-based UI & hooks",
    href: "/topics/react",
    iconName: "react",
  },
  {
    title: "JavaScript",
    description: "Cover ES6+ features, closures, and event loop intricacies.",
    href: "/topics/javascript",
    iconName: "javascript",
  },
  {
    title: "TypeScript",
    description: "JavaScript with types",
    href: "/topics/typescript",
    iconName: "typescript",
  },
  {
    title: "HTML",
    description: "Webpage structure essentials",
    href: "/topics/html",
    iconName: "html",
  },
  {
    title: "CSS",
    description: "Styling & layout basics",
    href: "/topics/css",
    iconName: "css",
  },
];

export default function Header() {
  const { isAuthenticated } = useCurrentUser();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header>
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between p-2"
        aria-label="Global"
      >
        <div className="flex items-center align-middle lg:flex-1">
          <a href="/" className="">
            <Image
              alt="ReactStudyKit logo"
              src="/logo.png"
              width={50}
              height={50}
            />
          </a>
          <span className="ml-2 font-bold text-primary">ReactStudyKit</span>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-primary"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        <NavigationMenu className="hidden lg:block">
          <NavigationMenuList>
            {isAuthenticated && (
              <NavigationMenuItem>
                <Link href="/dashboard" legacyBehavior passHref>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    Dashboard
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            )}

            <NavigationMenuItem>
              <NavigationMenuTrigger>Topics</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                  {topics.map((topic) => (
                    <ListItem
                      key={topic.title}
                      title={topic.title}
                      iconName={topic.iconName}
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
              <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid gap-3 p-6 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                  <li className="row-span-3">
                    <NavigationMenuLink asChild>
                      <a
                        className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                        href="/"
                      >
                        <Image
                          alt="ReactStudyKit logo"
                          src="/logo.png"
                          width={50}
                          height={50}
                        />
                        <div className="mb-2 mt-4 text-lg font-medium">
                          Explore Our Guides
                        </div>
                        <p className="text-sm leading-tight text-muted-foreground">
                          Discover a wide range of guides covering essential
                          topics like React, 1:1s, Git, and more!
                        </p>
                      </a>
                    </NavigationMenuLink>
                  </li>
                  <ListItem
                    href="/resources/version-control/git"
                    title="Git Basics"
                  >
                    Essential Git commands and workflows for managing your code.
                  </ListItem>
                  <ListItem
                    href="/resources/career-development/resume"
                    title="Building a Resume"
                  >
                    Tips and best practices for crafting a standout resume.
                  </ListItem>
                  <ListItem
                    href="/resources/react-development/react"
                    title="What is React"
                  >
                    An introduction to React and its core concepts for building
                    modern web applications.
                  </ListItem>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <>
            {isAuthenticated && (
              <div className="flex space-x-4">
                {/* {!isSubscribed && (
                  <SubscribeButton text="Upgrade" size={"xs"} />
                )} */}
                <UserButton />
              </div>
            )}

            <Unauthenticated>
              <SignInButton>
                <Button
                  variant={"ghost"}
                  className="text-base font-bold text-primary"
                >
                  Sign in
                </Button>
              </SignInButton>
            </Unauthenticated>
            <AuthLoading>
              <div className="flex space-x-4">
                {/* <Skeleton className="h-8 w-[90px]" /> */}
                <Skeleton className="h-8 w-8 rounded-full" />
              </div>
            </AuthLoading>
          </>
        </div>
      </nav>
      <Dialog
        className="lg:hidden"
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
      >
        <div className="fixed inset-0 z-10" />
        <DialogPanel className="fixed inset-y-0 right-0 z-10 flex w-full flex-col justify-between overflow-y-auto bg-white sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <a href="/" className="flex items-center justify-center">
                <Image
                  alt="ReactStudyKit logo"
                  src="/logo.png"
                  width={32}
                  height={32}
                />
                <span className="text-black">ReactStudyKit</span>
              </a>
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-gray-500/10">
                <div className="space-y-2 py-6">
                  <span className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">
                    Topics:
                  </span>
                  {topics.map((item) => (
                    <a
                      key={item.iconName}
                      href={item.href}
                      className="group -mx-3 ml-2 flex items-center gap-x-6 rounded-lg p-3 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                    >
                      <div className="flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white">
                        <SVGIcon name={item.iconName} />
                      </div>
                      {item.iconName}
                    </a>
                  ))}
                </div>
                <div className="space-y-2 py-6">
                  <a
                    href="/dashboard"
                    className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Dashboard
                  </a>

                  <a
                    href="/flashcards"
                    className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Flashcards
                  </a>

                  <a
                    href="/resources"
                    className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Resources
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="sticky bottom-0 grid grid-cols-2 divide-x divide-gray-900/5 bg-gray-50 text-center">
            <div className="w-full">
              {/* {!isSubscribed && (
                <SubscribeButton
                  className="w-full p-3 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-100"
                  text="Upgrade"
                />
              )} */}
            </div>
            <div className="flex w-full justify-center align-middle text-black">
              <Unauthenticated>
                <SignInButton>
                  <Button className="bg-inherit">Sign in</Button>
                </SignInButton>
              </Unauthenticated>
              <Authenticated>
                <UserButton />
              </Authenticated>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a"> & { iconName?: string }
>(({ className, title, iconName, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "flex items-start space-x-3 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className,
          )}
          {...props}
        >
          {iconName && (
            <div className="flex-shrink-0">
              <SVGIcon
                name={iconName}
                size={24}
                className="text-accent-foreground"
              />
            </div>
          )}
          <div className="flex-1">
            <div className="mb-1 text-sm font-medium leading-none">{title}</div>
            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
              {children}
            </p>
          </div>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";
