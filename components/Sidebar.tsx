"use client";

import { DocumentDuplicateIcon, HomeIcon } from "@heroicons/react/20/solid";
import {
  Cog6ToothIcon,
  CommandLineIcon,
  RectangleStackIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import { SiDiscord } from "react-icons/si";

import { joinDiscord } from "@/lib/constants";

import { Hint } from "./Hint";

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

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

interface SidebarProps {
  storageKey?: string;
}

export default function Sidebar({ storageKey }: SidebarProps) {
  return (
    <div className="h-screen">
      <div className={"hidden h-screen w-14 border-r md:flex md:flex-col"}>
        <nav
          className={classNames("flex flex-1 flex-col border-r ")}
          aria-label="Sidebar"
        >
          {/* React Study Kit Panel */}
          <a
            href="/"
            className={classNames(
              "flex h-14 flex-col items-center space-x-2 border-b border-gray-800 py-2",
            )}
          >
            <Image width="48" height="48" src="/logo.png" alt="" />
          </a>

          {/* Navigation Panel */}
          <div className="flex h-full w-full flex-col justify-between">
            <ul role="list" className="space-y-4 p-4">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={classNames(
                      "justify-center",
                      item.current
                        ? "bg-gray-50 text-indigo-600"
                        : "text-white hover:text-indigo-600",
                      "group flex items-center gap-x-3 rounded-md text-sm font-semibold",
                    )}
                  >
                    <Hint description={item.name} sideOffset={15}>
                      <item.icon
                        className={classNames(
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
              className={classNames(
                "mb-2 flex-col items-center space-y-4",
                "flex px-4 py-2 ",
              )}
            >
              <Link
                href={joinDiscord}
                className="flex items-center gap-x-3 rounded-md text-sm font-semibold leading-6 hover:text-indigo-600"
              >
                <Hint description={"Join Discord"} sideOffset={15}>
                  <SiDiscord
                    className="h-6 w-6 hover:text-indigo-600"
                    aria-hidden="true"
                  />
                </Hint>
              </Link>
              <Link
                href={"/settings"}
                className="flex items-center gap-x-3 rounded-md text-sm font-semibold leading-6 hover:text-indigo-600"
              >
                <Hint description={"Settings"} sideOffset={15}>
                  <Cog6ToothIcon
                    className="h-6 w-6 hover:text-indigo-600"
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
