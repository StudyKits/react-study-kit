"use client";

import { DocumentDuplicateIcon, HomeIcon } from "@heroicons/react/20/solid";
import {
  Cog6ToothIcon,
  CommandLineIcon,
  RectangleStackIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { Hint } from "./Hint";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: HomeIcon, current: false },
  {
    name: "Questions",
    href: "/questions",
    icon: CommandLineIcon,
    current: false,
    children: [
      { name: "React", href: "/questions/react", current: false },
      { name: "React Native", href: "/questions/react-native", current: false },
      { name: "JavaScript", href: "/questions/javascript", current: false },
      { name: "TypeScript", href: "/questions/typescript", current: false },
      { name: "HTML", href: "/questions/html", current: false },
      { name: "CSS", href: "/questions/css", current: false },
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
      <div className={"hidden h-screen md:flex md:flex-col border-r w-14"}>
        <nav
          className={classNames("flex flex-1 flex-col border-r ")}
          aria-label="Sidebar"
        >
          {/* React Study Kit Panel */}
          <a
            href="/"
            className={classNames(
              "flex flex-col items-center border-b border-gray-800 space-x-2 py-2 h-14"
            )}
          >
            <img className="h-12 w-12" src="/logo.png" alt="" />
          </a>

          {/* Navigation Panel */}
          <div className="flex flex-col h-full justify-between w-full">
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
                      "group flex gap-x-3 rounded-md text-sm font-semibold items-center"
                    )}
                  >
                    <Hint description={item.name} sideOffset={15}>
                      <item.icon
                        className={classNames(
                          item.current
                            ? "text-indigo-600"
                            : "text-gray-400 group-hover:text-indigo-600 h-6 w-6",
                          ""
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
                "flex-col items-center space-y-4 mb-2",
                "flex px-4 py-2 "
              )}
            >
              <Link
                href={"/settings"}
                className="hover:text-indigo-600 flex gap-x-3 rounded-md text-sm leading-6 font-semibold items-center"
              >
                <Hint description={"Settings"} sideOffset={15}>
                  <Cog6ToothIcon
                    className="hover:text-indigo-600 h-6 w-6"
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
