"use client";

import { useEffect, useState } from "react";

import { SignInButton, UserButton } from "@clerk/nextjs";
import {
  Dialog,
  DialogPanel,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { DocumentDuplicateIcon } from "@heroicons/react/20/solid";
import {
  Bars3Icon,
  ChartPieIcon,
  CommandLineIcon,
  RectangleStackIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { AuthLoading, Authenticated, Unauthenticated } from "convex/react";
import { BugIcon, LibraryIcon, PanelLeftClose, PanelRightClose, Vote } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaCoffee, FaHourglass, FaStopwatch, FaTree } from "react-icons/fa";
import { MdOutlineFeedback } from "react-icons/md";
import { SiDiscord, SiReddit } from "react-icons/si";

import { joinDiscord, joinReddit } from "@/lib/constants";
import { usePomodoroTimer } from "@/lib/hooks/usePomodoroTimer";
import { cn } from "@/lib/utils";

import { FeedbackDialog } from "./FeedbackDialog";
import { Hint } from "./Hint";
import PomodoroTimer from "./PomodoroTimer";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Skeleton } from "./ui/skeleton";

const navigation = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: ChartPieIcon,
    current: false,
  },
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
    name: "Library",
    href: "/library",
    icon: LibraryIcon,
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
  { name: "Polls", href: "/polls", icon: Vote, current: false },
  {
    name: "Find the bug",
    href: "/find-the-bug",
    icon: BugIcon,
    current: false,
  },
];

interface SidebarProps {
  setExpandedWidth: (width: "w-14" | "w-64") => void;
}

export default function Sidebar({ setExpandedWidth }: SidebarProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    setExpandedWidth(isExpanded ? "w-64" : "w-14");
  }, [isExpanded]);

  const pathname = usePathname();

  const pomodoroTimer = usePomodoroTimer();
  const { isTimerStarted, pomodoroStep, timeDisplay, timerTab } = pomodoroTimer;

  const renderTimerIcon = () => {
    if (isTimerStarted) {
      if (timerTab === "pomodoro") {
        if (pomodoroStep.includes("short-break")) {
          return <FaCoffee size={28} />;
        }

        if (pomodoroStep === "long-break") {
          return <FaTree size={28} />;
        }
      }

      return <FaHourglass size={28} />;
    }

    return <FaStopwatch size={28} />;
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
                      onClick={() => setSidebarOpen(false)}
                    >
                      <XMarkIcon
                        className="h-7 w-7 text-white"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </TransitionChild>

                <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-black px-6 pb-2 ring-1 ring-white/10">
                  <div className="flex h-16 shrink-0 items-center gap-1">
                    <a href="/">
                      <Image
                        src="/logo.png"
                        alt="ReactStudyKit logo"
                        width={50}
                        height={50}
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
                              "flex items-center p-2 text-sm font-semibold",
                              item.current
                                ? "bg-gray-800 text-white"
                                : "text-gray-400 hover:bg-gray-700 hover:text-white",
                              "group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6",
                            )}
                          >
                            <item.icon
                              className="h-7 w-7 shrink-0"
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

      {/* Expandable sidebar for desktop */}
      <div
        className={cn(
          "hidden border-r lg:fixed lg:inset-y-0 lg:left-0 lg:top-0 lg:z-50 lg:block lg:overflow-y-auto lg:pb-4 lg:pt-4",
          isExpanded ? "lg:w-56" : "lg:w-14",
          "transition-all duration-300 ease-in-out",
        )}
      >
        <nav className={cn("flex h-full flex-col")} aria-label="Sidebar">
          {/* React Study Kit Panel */}
          <div className={cn("flex flex-col items-start space-y-4 px-4 py-4")}>
            <a href="/" className="flex items-center gap-3">
              <div className="relative h-7 w-7">
                <Image
                  src="/logo.png"
                  alt="ReactStudyKit logo"
                  layout="fill"
                  objectFit="cover"
                  objectPosition="center"
                />
              </div>
              {isExpanded && <span className="">ReactStudyKit</span>}
            </a>
          </div>

          {/* Navigation Panel */}
          <div className="flex flex-1 flex-col justify-between">
            {/* top */}
            <ul
              role="list"
              className={cn("flex flex-col items-start space-y-4 px-4 py-2")}
            >
              {navigation.map((item) => {
                const isActive = pathname.startsWith(item.href);
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 text-sm font-semibold",
                        isActive
                          ? "text-primary"
                          : "text-gray-400 hover:text-primary hover:no-underline",
                      )}
                    >
                      <Hint description={item.name} sideOffset={15}>
                        <item.icon
                          className={cn("h-7 w-7")}
                          aria-hidden="true"
                        />
                      </Hint>
                      {isExpanded && <span className="">{item.name}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* bottom */}
            <div
              className={cn("flex flex-col items-start space-y-4 px-4 py-2")}
            >
              <Popover>
                <PopoverTrigger asChild>
                  <div
                    className={cn(
                      "flex cursor-pointer items-center gap-3 text-sm font-semibold text-gray-400 hover:text-primary hover:no-underline",
                    )}
                  >
                    <Hint description={"Timer"} sideOffset={15}>
                      <div className={cn("flex flex-col")}>
                        <div className="flex items-center gap-3">
                          {renderTimerIcon()}
                          {isExpanded && <span className="">Timer</span>}
                        </div>
                        {isTimerStarted && (
                          <span className="text-xxs">{timeDisplay}</span>
                        )}
                      </div>
                    </Hint>
                  </div>
                </PopoverTrigger>
                <PopoverContent align="end" side="right" sideOffset={15}>
                  <PomodoroTimer {...pomodoroTimer} />
                </PopoverContent>
              </Popover>
              <FeedbackDialog>
                <div
                  className={cn(
                    "flex cursor-pointer items-center gap-3 text-sm font-semibold text-gray-400 hover:text-primary hover:no-underline",
                  )}
                >
                  <Hint description={"Feedback"} sideOffset={15}>
                    <div className="flex items-center gap-3">
                      <MdOutlineFeedback className="h-7 w-7" />
                      {isExpanded && <span className="">Feedback</span>}
                    </div>
                  </Hint>
                </div>
              </FeedbackDialog>
              <a
                href={joinReddit}
                target="_blank"
                className={cn(
                  "flex items-center gap-3 text-sm font-semibold text-gray-400 hover:text-primary hover:no-underline",
                )}
              >
                <Hint description={"Reddit Community"} sideOffset={15}>
                  <div className="flex items-center gap-3">
                    <SiReddit className="h-7 w-7" />
                    {isExpanded && <span className="">Reddit</span>}
                  </div>
                </Hint>
              </a>
              <a
                href={joinDiscord}
                target="_blank"
                className={cn(
                  "flex items-center gap-3 text-sm font-semibold text-gray-400 hover:text-primary hover:no-underline",
                )}
              >
                <Hint description={"Discord Community"} sideOffset={15}>
                  <div className="flex items-center gap-3">
                    <SiDiscord className="h-7 w-7" />
                    {isExpanded && <span className="">Discord</span>}
                  </div>
                </Hint>
              </a>
              {/* <Link
                href={"/settings"}
                className="flex items-center gap-x-3 rounded-md text-sm font-semibold leading-6 hover:text-primary"
              >
                <Hint description={"Settings"} sideOffset={15}>
                  <Cog6ToothIcon
                    className="h-7 w-7 text-gray-400 hover:text-primary"
                    aria-hidden="true"
                  />
                </Hint>
              </Link> */}
              <Authenticated>
                <div className="flex cursor-pointer items-center gap-3 text-sm font-semibold text-gray-400 hover:text-primary hover:no-underline">
                  <UserButton />
                  {isExpanded && <span>Profile</span>}
                </div>
              </Authenticated>
              <AuthLoading>
                <Skeleton className="rounded-full h-7 w-7" />
              </AuthLoading>
            </div>
          </div>

          <div className="flex px-4 py-6">
            <button
              type="button"
              className={cn(
                "text-gray-400 hover:text-primary hover:no-underline",
              )}
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? (
                <PanelLeftClose className="h-7 w-7" />
              ) : (
                <PanelRightClose className="h-7 w-7" />
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Static top header for mobile */}
      <div className="flex h-14 items-center gap-x-6 border-b border-gray-800 bg-inherit px-6 py-1 shadow-sm lg:hidden">
        <button
          type="button"
          className="-m-2.5 p-2.5 text-gray-400 lg:hidden"
          onClick={() => setSidebarOpen(true)}
        >
          <Bars3Icon className="h-7 w-7" aria-hidden="true" />
        </button>
        <div className="flex-1 text-sm font-semibold leading-6 text-white">
          ReactStudyKit
        </div>
        <>
          <Authenticated>
            <div className="flex space-x-4">
              <UserButton />
            </div>
          </Authenticated>
          <Unauthenticated>
            <SignInButton mode="modal" />
          </Unauthenticated>
          <AuthLoading>
            <div className="flex space-x-4">
              <Skeleton className="h-8 w-[90px]" />
              <Skeleton className="rounded-full h-7 w-7" />
            </div>
          </AuthLoading>
        </>
      </div>
    </>
  );
}
