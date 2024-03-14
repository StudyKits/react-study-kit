"use client";

import { DocumentDuplicateIcon, HomeIcon } from "@heroicons/react/20/solid";
import {
  Cog6ToothIcon,
  CommandLineIcon,
  RectangleStackIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import { FaCoffee, FaHourglass, FaStopwatch, FaTree } from "react-icons/fa";
import { MdOutlineFeedback } from "react-icons/md";
import { SiDiscord } from "react-icons/si";

import { joinDiscord } from "@/lib/constants";
import { usePomodoroTimer } from "@/lib/hooks/usePomodoroTimer";
import { cn } from "@/lib/utils";

import { FeedbackDialog } from "./FeedbackDialog";
import { Hint } from "./Hint";
import PomodoroTimer from "./PomodoroTimer";
import { Button } from "./ui/button";
import { Dialog, DialogTrigger } from "./ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: HomeIcon, current: false },
  {
    name: "Topics",
    href: "/topics",
    icon: CommandLineIcon,
    current: false,
    children: [
      { name: "React", href: "/topics/react", current: false },
      { name: "React Native", href: "/topics/react-native", current: false },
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
      {
        name: "React Native",
        href: "/flashcards/react-native",
        current: false,
      },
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

interface SidebarProps {
  storageKey?: string;
}

export default function Sidebar({ storageKey }: SidebarProps) {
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
    <div className="sticky top-0 h-screen">
      <div className={"hidden h-screen w-14 border-r md:flex md:flex-col"}>
        <nav
          className={cn("flex flex-1 flex-col border-r")}
          aria-label="Sidebar"
        >
          {/* React Study Kit Panel */}
          <a
            href="/"
            className={cn(
              "flex h-14 flex-col items-center space-x-2 border-b border-gray-800 py-2",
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
          <div className="flex h-full w-full flex-col justify-between">
            <ul role="list" className="space-y-4 p-4">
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

              <Dialog>
                <DialogTrigger asChild>
                  <div className="flex items-center gap-x-3 rounded-md text-sm font-semibold leading-6 hover:text-indigo-600">
                    <Hint description={"Settings"} sideOffset={15}>
                      <MdOutlineFeedback
                        className="h-6 w-6 text-gray-400 hover:text-indigo-600"
                        aria-hidden="true"
                      />
                    </Hint>
                  </div>
                </DialogTrigger>
                <FeedbackDialog />
              </Dialog>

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
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}
