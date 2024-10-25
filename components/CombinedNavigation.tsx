"use client";

import React, { useEffect, useState } from "react";

import { SignInButton, UserButton } from "@clerk/nextjs";
import { Dialog, Transition, TransitionChild } from "@headlessui/react";
import {
  Bars3Icon,
  ChartPieIcon,
  DocumentDuplicateIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { AuthLoading, Authenticated, Unauthenticated } from "convex/react";
import {
  BugIcon,
  GraduationCapIcon,
  HelpCircle,
  LibraryIcon,
  Newspaper,
  PanelLeftClose,
  PanelRightClose,
  PuzzleIcon,
  UserX,
  Vote,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaCoffee, FaHourglass, FaStopwatch, FaTree } from "react-icons/fa";
import { SiDiscord, SiReddit } from "react-icons/si";

import { FeedbackDialog } from "@/components/FeedbackDialog";
import { Hint } from "@/components/Hint";
import PomodoroTimer from "@/components/PomodoroTimer";
import SVGIcon from "@/components/SVGIcon";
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
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Skeleton } from "@/components/ui/skeleton";
import { joinDiscord, joinReddit } from "@/lib/constants";
import { usePomodoroTimer } from "@/lib/hooks/usePomodoroTimer";
import { cn } from "@/lib/utils";

import { ThemeToggle } from "./ThemeToggle";

interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
  current: boolean;
  children?: { name: string; href: string; current: boolean }[];
}

const navigation: NavItem[] = [
  { name: "Dashboard", href: "/dashboard", icon: ChartPieIcon, current: false },
  {
    name: "Library",
    href: "/library",
    icon: LibraryIcon,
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
    icon: GraduationCapIcon,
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
        href: "/resources/career-development/resume",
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
  { name: "News", href: "/news", icon: Newspaper, current: false },
  {
    name: "Find the bug",
    href: "/games/find-the-bug",
    icon: BugIcon,
    current: false,
  },
  {
    name: "Code Puzzle",
    href: "/games/code-puzzle",
    icon: PuzzleIcon,
    current: false,
  },
];

const topics = [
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
    title: "Reddit",
    href: joinReddit,
    description: "Dive into in-depth discussions",
  },
  {
    title: "Discord",
    href: joinDiscord,
    description: "Engage in real-time conversations",
  },
  {
    title: "Polls",
    href: "/polls",
    description: "Participate in trending polls",
  },
];

interface CombinedNavigationProps {
  isMarketingPage?: boolean;
  setExpandedWidth?: (width: "w-14" | "w-64") => void;
}

const useNavigation = (
  isMarketingPage: boolean,
  setExpandedWidth?: (width: "w-14" | "w-64") => void,
) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (setExpandedWidth) {
      setExpandedWidth(isExpanded ? "w-64" : "w-14");
    }
  }, [isExpanded, setExpandedWidth]);

  return { sidebarOpen, setSidebarOpen, isExpanded, setIsExpanded, pathname };
};

const NavItem: React.FC<{
  item: NavItem;
  isExpanded: boolean;
  isMobile: boolean;
  isMarketingPage: boolean;
}> = ({ item, isExpanded, isMobile, isMarketingPage }) => {
  const pathname = usePathname();
  const isActive = pathname.startsWith(item.href);

  return (
    <li>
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
          <item.icon className={cn("h-7 w-7")} aria-hidden="true" />
        </Hint>
        {(isExpanded || isMobile || isMarketingPage) && (
          <span>{item.name}</span>
        )}
      </Link>
    </li>
  );
};

const NavItems: React.FC<{
  isExpanded: boolean;
  isMobile: boolean;
  isMarketingPage: boolean;
}> = ({ isExpanded, isMobile, isMarketingPage }) => (
  <ul
    role="list"
    className={cn(
      "flex flex-col items-start space-y-4",
      isMobile ? "px-2" : "px-4 py-2",
    )}
  >
    {navigation.map((item) => (
      <NavItem
        key={item.name}
        item={item}
        isExpanded={isExpanded}
        isMobile={isMobile}
        isMarketingPage={isMarketingPage}
      />
    ))}
    <li>
      <a
        href={joinReddit}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "flex items-center gap-3 text-sm font-semibold text-gray-400 hover:text-primary hover:no-underline",
        )}
      >
        <Hint description="Reddit Community" sideOffset={15}>
          <div className="flex items-center gap-3">
            <SiReddit className="h-7 w-7" />
            {(isExpanded || isMobile || isMarketingPage) && <span>Reddit</span>}
          </div>
        </Hint>
      </a>
    </li>
    <li>
      <a
        href={joinDiscord}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "flex items-center gap-3 text-sm font-semibold text-gray-400 hover:text-primary hover:no-underline",
        )}
      >
        <Hint description="Discord Community" sideOffset={15}>
          <div className="flex items-center gap-3">
            <SiDiscord className="h-7 w-7" />
            {(isExpanded || isMobile || isMarketingPage) && (
              <span>Discord</span>
            )}
          </div>
        </Hint>
      </a>
    </li>
  </ul>
);

const TimerButton: React.FC<{
  isExpanded: boolean;
  isMarketingPage: boolean;
}> = ({ isExpanded, isMarketingPage }) => {
  const {
    isTimerStarted,
    pomodoroStep,
    timeDisplay,
    timerTab,
    ...pomodoroProps
  } = usePomodoroTimer();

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
    <Popover>
      <PopoverTrigger asChild>
        <div
          className={cn(
            "flex cursor-pointer items-center gap-3 text-sm font-semibold text-gray-400 hover:text-primary hover:no-underline",
          )}
        >
          <Hint description="Timer" sideOffset={15}>
            <div className={cn("flex flex-col")}>
              <div className="flex items-center gap-3">
                {renderTimerIcon()}
                {(isExpanded || isMarketingPage) && <span>Timer</span>}
              </div>
              {isTimerStarted && (
                <span className="text-xxs">{timeDisplay}</span>
              )}
            </div>
          </Hint>
        </div>
      </PopoverTrigger>
      <PopoverContent align="end" side="right" sideOffset={15}>
        <PomodoroTimer
          isTimerStarted={isTimerStarted}
          pomodoroStep={pomodoroStep}
          timeDisplay={timeDisplay}
          timerTab={timerTab}
          {...pomodoroProps}
        />
      </PopoverContent>
    </Popover>
  );
};

const BottomItems: React.FC<{
  isExpanded: boolean;
  isMobile: boolean;
  isMarketingPage: boolean;
}> = ({ isExpanded, isMobile, isMarketingPage }) => (
  <div
    className={cn(
      "flex flex-col items-start space-y-4",
      isMobile ? "px-2 pb-2" : "px-4 py-2",
    )}
  >
    {!isMarketingPage && !isMobile && (
      <>
        <TimerButton
          isExpanded={isExpanded}
          isMarketingPage={isMarketingPage}
        />
        <FeedbackDialog>
          <div
            className={cn(
              "flex cursor-pointer items-center gap-3 text-sm font-semibold text-gray-400 hover:text-primary hover:no-underline",
            )}
          >
            <Hint description="Support" sideOffset={15}>
              <div className="flex items-center gap-3">
                <HelpCircle className="h-7 w-7" />
                {(isExpanded || isMarketingPage) && <span>Support</span>}
              </div>
            </Hint>
          </div>
        </FeedbackDialog>
        <div
          className={cn(
            "flex cursor-pointer items-center gap-3 text-sm font-semibold text-gray-400 hover:text-primary hover:no-underline",
          )}
        >
          <Hint description="Theme" sideOffset={15}>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              {(isExpanded || isMobile || isMarketingPage) && (
                <span>Theme</span>
              )}
            </div>
          </Hint>
        </div>
      </>
    )}
    <Authenticated>
      <div className="flex cursor-pointer items-center gap-3 text-sm font-semibold text-gray-400 hover:text-primary hover:no-underline">
        <UserButton />
        {(isExpanded || isMobile) && <span>Profile</span>}
      </div>
    </Authenticated>
    <Unauthenticated>
      <SignInButton mode="modal">
        <button className="flex items-center gap-3 text-sm font-semibold text-gray-400 hover:text-primary hover:no-underline">
          <Hint description="Sign In" sideOffset={15}>
            <UserX className="h-7 w-7" />
          </Hint>
          {(isExpanded || isMobile || isMarketingPage) && <span>Sign In</span>}
        </button>
      </SignInButton>
    </Unauthenticated>
    <AuthLoading>
      <Skeleton className="rounded-full h-7 w-7" />
    </AuthLoading>
  </div>
);

const MarketingHeader: React.FC<{
  setSidebarOpen: (value: boolean) => void;
}> = ({ setSidebarOpen }) => (
  <header>
    <nav
      className="mx-auto flex max-w-7xl items-center justify-between p-2"
      aria-label="Global"
    >
      <div className="flex lg:flex-1">
        <a href="/" className="flex items-center gap-2">
          <Image
            alt="ReactStudyKit logo"
            src="/logo.png"
            width={30}
            height={30}
          />
          <span className="font-bold text-white">ReactStudyKit</span>
        </a>
      </div>
      <div className="flex lg:hidden">
        <button
          type="button"
          className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-primary"
          onClick={() => setSidebarOpen(true)}
        >
          <Bars3Icon className="h-6 w-6" aria-hidden="true" />
        </button>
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
          {/* <NavigationMenuItem>
            <Link href="/polls" legacyBehavior passHref>
              <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                Polls
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem> */}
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
                    target="_blank"
                  >
                    {community.description}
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
                    <a
                      className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                      href="/resources"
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
        <BottomItems
          isExpanded={false}
          isMobile={false}
          isMarketingPage={true}
        />
      </div>
    </nav>
  </header>
);

const Sidebar: React.FC<{
  isExpanded: boolean;
  setIsExpanded: (value: boolean) => void;
}> = ({ isExpanded, setIsExpanded }) => (
  <div
    className={cn(
      "hidden border-r lg:fixed lg:inset-y-0 lg:left-0 lg:top-0 lg:z-50 lg:block lg:overflow-y-auto lg:pb-4 lg:pt-4",
      isExpanded ? "lg:w-64" : "lg:w-14",
      "transition-all duration-300 ease-in-out",
    )}
  >
    <nav className={cn("flex h-full flex-col")} aria-label="Sidebar">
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
          {isExpanded && <span>ReactStudyKit</span>}
        </a>
      </div>
      <div className="flex flex-1 flex-col justify-between">
        <NavItems
          isExpanded={isExpanded}
          isMobile={false}
          isMarketingPage={false}
        />
        <BottomItems
          isExpanded={isExpanded}
          isMobile={false}
          isMarketingPage={false}
        />
      </div>
      <div className="flex px-4 py-6">
        <Hint
          description={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
          sideOffset={15}
        >
          <button
            type="button"
            className={cn(
              "flex items-center gap-3 text-sm font-semibold text-gray-400 hover:text-primary hover:no-underline",
            )}
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? (
              <PanelLeftClose className="h-7 w-7" />
            ) : (
              <PanelRightClose className="h-7 w-7" />
            )}
            {isExpanded && <span>{isExpanded ? "Collapse" : "Expand"}</span>}
          </button>
        </Hint>
      </div>
    </nav>
  </div>
);

const MobileMenu: React.FC<{
  sidebarOpen: boolean;
  setSidebarOpen: (value: boolean) => void;
}> = ({ sidebarOpen, setSidebarOpen }) => (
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
          <Dialog.Panel className="relative mr-16 flex w-full max-w-xs flex-1">
            <div className="absolute left-full top-0 flex w-16 justify-center pt-5">
              <button
                type="button"
                className="-m-2.5 p-2.5"
                onClick={() => setSidebarOpen(false)}
              >
                <XMarkIcon className="h-6 w-6 text-white" aria-hidden="true" />
              </button>
            </div>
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
                <NavItems
                  isExpanded={true}
                  isMobile={true}
                  isMarketingPage={false}
                />
              </nav>
              <BottomItems
                isExpanded={true}
                isMobile={true}
                isMarketingPage={false}
              />
            </div>
          </Dialog.Panel>
        </TransitionChild>
      </div>
    </Dialog>
  </Transition>
);

export default function CombinedNavigation({
  isMarketingPage = false,
  setExpandedWidth,
}: CombinedNavigationProps) {
  const { sidebarOpen, setSidebarOpen, isExpanded, setIsExpanded } =
    useNavigation(isMarketingPage, setExpandedWidth);

  if (isMarketingPage) {
    return (
      <>
        <MarketingHeader setSidebarOpen={setSidebarOpen} />
        <MobileMenu sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      </>
    );
  }

  return (
    <>
      <Sidebar isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
      <MobileMenu sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex h-14 items-center justify-between gap-x-6 border-b border-gray-800 bg-inherit px-6 py-1 shadow-sm lg:hidden">
        <button
          type="button"
          className="-m-2.5 p-2.5 text-gray-400 lg:hidden"
          onClick={() => setSidebarOpen(true)}
        >
          <Bars3Icon className="h-7 w-7" aria-hidden="true" />
        </button>
        <div className="text-sm font-semibold leading-6 text-white">
          ReactStudyKit
        </div>
        <FeedbackDialog>
          <div className="flex cursor-pointer items-center text-sm font-semibold text-gray-400 hover:text-primary hover:no-underline">
            <Hint description="Support" sideOffset={15}>
              <HelpCircle className="h-7 w-7" />
            </Hint>
          </div>
        </FeedbackDialog>
      </div>
    </>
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
