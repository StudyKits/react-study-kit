"use client";

import { useState } from "react";

import { SignInButton, UserButton, useUser } from "@clerk/nextjs";
import {
  Dialog,
  DialogPanel,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { DocumentDuplicateIcon, HomeIcon } from "@heroicons/react/20/solid";
import {
  Bars3Icon,
  Cog6ToothIcon,
  CommandLineIcon,
  RectangleStackIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { AuthLoading, Authenticated, Unauthenticated } from "convex/react";
import Image from "next/image";
import Link from "next/link";
import { FaCoffee, FaHourglass, FaStopwatch, FaTree } from "react-icons/fa";
import { MdOutlineFeedback } from "react-icons/md";
import { SiDiscord } from "react-icons/si";

import { joinDiscord } from "@/lib/constants";
import { useIsSubscribed } from "@/lib/hooks/useIsSubscribed";
import { usePomodoroTimer } from "@/lib/hooks/usePomodoroTimer";
import { cn } from "@/lib/utils";

import { FeedbackDialog } from "./FeedbackDialog";
import { Hint } from "./Hint";
import PomodoroTimer from "./PomodoroTimer";
import SubscribeButton from "./SubscribeButton";
import { Button } from "./ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Skeleton } from "./ui/skeleton";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: HomeIcon, current: false },
  {
    name: "Topics",
    href: "/topics",
    icon: CommandLineIcon,
    current: false,
    children: [
      { name: "React", href: "/topics/react", current: false },
      { name: "JavaScript", href: "/topics/javascript", current: false },
      { name: "TypeScript", href: "/topics/typescript", current: false },
      { name: "HTML", href: "/topics/html", current: false },
      { name: "CSS", href: "/topics/css", current: false },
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
  {
    name: "Resources",
    href: "/resources",
    icon: DocumentDuplicateIcon,
    current: false,
    children: [
      { name: "Resume Guides", href: "/resume-guides", current: false },
      { name: "Interview Guides", href: "/interview-guides", current: false },
      {
        name: "System Design Guides",
        href: "/system-design-guides",
        current: false,
      },
      { name: "Events", href: "/events", current: false },
    ],
  },
];

export default function Sidebar() {
  const { user } = useUser();
  const isSubscribed = useIsSubscribed();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pomodoroTimer = usePomodoroTimer();

  const renderTimerIcon = () => {
    if (pomodoroTimer.isTimerStarted) {
      if (pomodoroTimer.pomodoroStep.includes("short-break")) {
        return <FaCoffee size={22} />;
      }

      if (pomodoroTimer.pomodoroStep === "long-break") {
        return <FaTree size={22} />;
      }

      return <FaHourglass size={22} />;
    }

    return <FaStopwatch size={22} />;
  };

  return (
    <>
      {/* Slide out menu for mobile */}
      <Transition show={sidebarOpen}>
        <Dialog className="relative z-50 lg:hidden" onClose={setSidebarOpen}>
          <TransitionChild
            enter="transition-opacity ease-linear duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-linear duration-300"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-gray-900/80" />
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
                      onClick={() => setSidebarOpen(false)}
                    >
                      <span className="sr-only">Close sidebar</span>
                      <XMarkIcon
                        className="h-6 w-6 text-white"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </TransitionChild>

                <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-gray-900 px-6 pb-2 ring-1 ring-white/10">
                  <div className="flex h-16 shrink-0 items-center">
                    <a href="/">
                      <Image
                        src="/logo.png"
                        alt="ReactStudyKit logo"
                        width={48}
                        height={48}
                      />
                    </a>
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
                                : "text-gray-400 hover:bg-gray-800 hover:text-white",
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
                </div>
              </DialogPanel>
            </TransitionChild>
          </div>
        </Dialog>
      </Transition>

      {/* Static sidebar for desktop */}
      <div className="hidden border-r lg:fixed lg:inset-y-0 lg:left-0 lg:top-0 lg:z-50 lg:block lg:w-14 lg:overflow-y-auto lg:pb-2 lg:pt-2">
        <nav
          className={cn("flex h-full flex-1 flex-col border-r")}
          aria-label="Sidebar"
        >
          {/* React Study Kit Panel */}
          <a
            href="/"
            className={cn(
              "flex h-14 flex-col items-center space-x-2 border-b border-gray-800 pb-4",
            )}
          >
            <Image
              src="/logo.png"
              alt="ReactStudyKit logo"
              width={48}
              height={48}
            />
          </a>
          {/* Navigation Panel */}
          <div className="flex h-full w-full flex-col justify-between pt-4">
            {/* top */}
            <ul role="list" className="flex flex-col items-center space-y-4">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={cn(
                      "justify-center",
                      item.current
                        ? "bg-gray-50 text-indigo-600"
                        : "text-white hover:text-indigo-600",
                      "group flex items-center gap-x-3 rounded-md text-sm font-semibold",
                    )}
                  >
                    <Hint description={item.name} sideOffset={15}>
                      <item.icon
                        className={cn(
                          item.current
                            ? "text-indigo-600"
                            : "h-6 w-6 text-gray-400 group-hover:text-indigo-600",
                          "",
                        )}
                        aria-hidden="true"
                      />
                    </Hint>
                  </Link>
                </li>
              ))}
            </ul>
            {/* bottom */}
            <div
              className={cn(
                "mb-2 flex-col items-center space-y-4",
                "flex px-4 py-2 ",
              )}
            >
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    className={cn(
                      "text-gray-400 hover:text-indigo-600 hover:no-underline",
                      pomodoroTimer.isTimerStarted && "text-indigo-600",
                    )}
                    size="icon-sm"
                    variant="link"
                  >
                    <Hint description="Timer" sideOffset={15}>
                      <div className="flex flex-col items-center">
                        {renderTimerIcon()}
                        {pomodoroTimer.isTimerStarted && (
                          <span>{pomodoroTimer.timeDisplay}</span>
                        )}
                      </div>
                    </Hint>
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="end" side="right" sideOffset={20}>
                  <PomodoroTimer {...pomodoroTimer} />
                </PopoverContent>
              </Popover>
              <FeedbackDialog>
                <div className="flex items-center gap-x-3 rounded-md text-sm font-semibold leading-6 hover:text-indigo-600">
                  <Hint description="Feedback" sideOffset={15}>
                    <div>
                      <MdOutlineFeedback
                        className="h-6 w-6 text-gray-400 hover:text-indigo-600"
                        aria-hidden="true"
                      />
                    </div>
                  </Hint>
                </div>
              </FeedbackDialog>
              <Link
                href={joinDiscord}
                className="flex items-center gap-x-3 rounded-md text-sm font-semibold leading-6 hover:text-indigo-600"
              >
                <Hint description={"Join Discord"} sideOffset={15}>
                  <div>
                    <SiDiscord
                      className="h-6 w-6 text-gray-400 hover:text-indigo-600"
                      aria-hidden="true"
                    />
                  </div>
                </Hint>
              </Link>
              <Link
                href={"/settings"}
                className="flex items-center gap-x-3 rounded-md text-sm font-semibold leading-6 hover:text-indigo-600"
              >
                <Hint description={"Settings"} sideOffset={15}>
                  <Cog6ToothIcon
                    className="h-6 w-6 text-gray-400 hover:text-indigo-600"
                    aria-hidden="true"
                  />
                </Hint>
              </Link>
              <Authenticated>
                <UserButton afterSignOutUrl="/" />
              </Authenticated>
              <AuthLoading>
                <Skeleton className="h-8 w-8 rounded-full" />
              </AuthLoading>
            </div>
          </div>
        </nav>
      </div>

      {/* Static sidebar for mobile */}
      <div className="sticky top-0 z-40 flex h-14 items-center gap-x-6 border-b border-gray-800 px-1 py-1 shadow-sm sm:px-6 lg:hidden">
        <button
          type="button"
          className="-m-2.5 p-2.5 text-gray-400 lg:hidden"
          onClick={() => setSidebarOpen(true)}
        >
          <span className="sr-only">Open sidebar</span>
          <Bars3Icon className="h-6 w-6" aria-hidden="true" />
        </button>
        <div className="flex-1 text-sm font-semibold leading-6 text-white">
          ReactStudyKit
        </div>
        <>
          <Authenticated>
            <div className="flex space-x-4">
              {!isSubscribed && <SubscribeButton text="Upgrade" size={"xs"} />}
              <UserButton afterSignOutUrl="/" />
            </div>
          </Authenticated>
          <Unauthenticated>
            <SignInButton mode="modal" />
          </Unauthenticated>
          <AuthLoading>
            <div className="flex space-x-4">
              <Skeleton className="h-8 w-[90px]" />
              <Skeleton className="h-8 w-8 rounded-full" />
            </div>
          </AuthLoading>
        </>
      </div>
    </>
  );
}
