"use client";

import React, { useState } from "react";

import { SignInButton, UserButton } from "@clerk/nextjs";
import {
  Dialog,
  DialogPanel,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import {
  Bars3Icon,
  CommandLineIcon,
  DocumentDuplicateIcon,
  HomeIcon,
  RectangleStackIcon,
  UserCircleIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { Authenticated, AuthLoading, Unauthenticated } from "convex/react";
import { Vote } from "lucide-react";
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
    href: "/library/react",
    iconName: "react",
  },
  {
    title: "JavaScript",
    description: "Cover ES6+ features, closures, and event loop intricacies.",
    href: "/library/javascript",
    iconName: "javascript",
  },
  {
    title: "TypeScript",
    description: "JavaScript with types",
    href: "/library/typescript",
    iconName: "typescript",
  },
  {
    title: "HTML",
    description: "Webpage structure essentials",
    href: "/library/html",
    iconName: "html",
  },
  {
    title: "CSS",
    description: "Styling & layout basics",
    href: "/library/css",
    iconName: "css",
  },
];

const games: { title: string; href: string; description: string }[] = [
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

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: HomeIcon, current: false },
  {
    name: "Topics",
    href: "/library",
    icon: CommandLineIcon,
    current: false,
    children: [
      { name: "React", href: "/library/react", current: false },
      { name: "JavaScript", href: "/library/javascript", current: false },
      { name: "TypeScript", href: "/library/typescript", current: false },
      { name: "HTML", href: "/library/html", current: false },
      { name: "CSS", href: "/library/css", current: false },
    ],
  },
  {
    name: "Flashcards",
    href: "/flashcards",
    icon: RectangleStackIcon,
    current: false,
    children: [
      { name: "React", href: "/flashcards/react", current: false },
      { name: "JavaScript", href: "/flashcards/javascript", current: false },
      { name: "TypeScript", href: "/flashcards/typescript", current: false },
      { name: "HTML", href: "/flashcards/html", current: false },
      { name: "CSS", href: "/flashcards/css", current: false },
    ],
  },
  { name: "Polls", href: "/polls", icon: Vote, current: false },
  {
    name: "Resources",
    href: "/resources/version-control/git",
    icon: DocumentDuplicateIcon,
    current: false,
    children: [
      {
        name: "Version Control",
        href: "/resources/version-control/git",
        current: false,
      },
      {
        name: "Career Development",
        href: "/resources/career-developmentl/resume",
        current: false,
      },
      {
        name: "Project Management",
        href: "/resources/project-management/agile-vs-waterfall",
        current: false,
      },
      {
        name: "React Development",
        href: "/resources/react-development/react",
        current: false,
      },
    ],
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
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-primary"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        <div className="flex items-center align-middle lg:flex-1">
          <Link href="/" className="">
            <Image
              alt="ReactStudyKit logo"
              src="/logo.png"
              width={30}
              height={30}
              style={{
                maxWidth: "100%",
                height: "auto",
              }}
            />
          </Link>
          <span className="ml-2 font-bold text-white">ReactStudyKit</span>
        </div>

        <NavigationMenu className="hidden lg:block">
          <NavigationMenuList>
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
              <Link href="/polls" legacyBehavior passHref>
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                  Polls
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
              <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid gap-3 p-6 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                  <li className="row-span-3">
                    <NavigationMenuLink asChild>
                      <Link
                        className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                        href="/"
                      >
                        <Image
                          alt="ReactStudyKit logo"
                          src="/logo.png"
                          width={50}
                          height={50}
                          style={{
                            maxWidth: "100%",
                            height: "auto",
                          }}
                        />
                        <div className="mb-2 mt-4 text-lg font-medium">
                          Explore Our Guides
                        </div>
                        <p className="text-sm leading-tight text-muted-foreground">
                          Discover a wide range of guides covering essential
                          topics like React, 1:1s, Git, and more!
                        </p>
                      </Link>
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
                <a href="/dashboard">
                  <Button variant={"ghost"} className="text-base font-bold">
                    Dashboard
                  </Button>
                </a>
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
                <Skeleton className="h-8 w-[90px]" />
                <Skeleton className="h-8 w-8 rounded-full" />
              </div>
            </AuthLoading>
          </>
        </div>
      </nav>
      {/* Slide out menu for mobile */}
      <Transition show={mobileMenuOpen}>
        <Dialog className="relative z-50 lg:hidden" onClose={setMobileMenuOpen}>
          <TransitionChild
            enter="transition-opacity ease-linear duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-linear duration-300"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/70" />
          </TransitionChild>

          <div className="fixed inset-0 flex">
            <TransitionChild
              enter="transition ease-in-out duration-300 transform"
              enterFrom="-translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in-out duration-300 transform"
              leaveFrom="translate-x-0"
              leaveTo="-translate-x-full"
            >
              <DialogPanel className="relative mr-16 flex w-full max-w-xs flex-1">
                <TransitionChild
                  enter="ease-in-out duration-300"
                  enterFrom="opacity-0"
                  enterTo="opacity-100"
                  leave="ease-in-out duration-300"
                  leaveFrom="opacity-100"
                  leaveTo="opacity-0"
                >
                  <div className="absolute left-full top-0 flex w-16 justify-center pt-5">
                    <button
                      type="button"
                      className="-m-2.5 p-2.5"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <XMarkIcon
                        className="h-6 w-6 text-white"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </TransitionChild>

                <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-black px-6 pb-2 ring-1 ring-white/10">
                  <div className="flex h-16 shrink-0 items-center gap-1">
                    <Link href="/">
                      <Image
                        src="/logo.png"
                        alt="ReactStudyKit logo"
                        width={50}
                        height={50}
                        style={{
                          maxWidth: "100%",
                          height: "auto",
                        }}
                      />
                    </Link>
                    <span className="text-white">ReactStudyKit</span>
                  </div>
                  <nav className="flex flex-1 flex-col">
                    <ul role="list" className="-mx-2 flex-1 space-y-1">
                      {navigation.map((item) => (
                        <li key={item.name}>
                          <a
                            href={item.href}
                            className={cn(
                              item.current
                                ? "bg-gray-800 text-white"
                                : "text-gray-400 hover:bg-gray-800 hover:text-primary",
                              "group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6",
                            )}
                          >
                            <item.icon
                              className="h-6 w-6 shrink-0"
                              aria-hidden="true"
                            />
                            {item.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                  <div className="sticky bottom-2 flex items-center">
                    <div className="text-gray-400 hover:bg-gray-800 hover:text-primary">
                      <Unauthenticated>
                        <SignInButton>
                          <Button variant={"ghost"} className="flex gap-x-3">
                            <UserCircleIcon width={24} />
                            Sign in
                          </Button>
                        </SignInButton>
                      </Unauthenticated>
                      <Authenticated>
                        <UserButton />
                      </Authenticated>
                    </div>
                  </div>
                </div>
              </DialogPanel>
            </TransitionChild>
          </div>
        </Dialog>
      </Transition>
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
