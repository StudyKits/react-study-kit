import { useState } from "react";

import { SignInButton, UserButton, useUser } from "@clerk/nextjs";
import {
  Dialog,
  DialogPanel,
  Popover,
  PopoverButton,
  PopoverGroup,
  PopoverPanel,
  Transition,
} from "@headlessui/react";
import {
  ChevronDownIcon,
  PhoneIcon,
  PlayCircleIcon,
} from "@heroicons/react/20/solid";
import {
  Bars3Icon,
  ChartPieIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { Authenticated, AuthLoading, Unauthenticated } from "convex/react";
import Image from "next/image";

import { useIsSubscribed } from "@/lib/hooks/useIsSubscribed";

import SubscribeButton from "./SubscribeButton";
import SVGIcon from "./SVGIcon";
import { Skeleton } from "./ui/skeleton";

const topics = [
  {
    name: "React",
    description: "Component-based UI & hooks",
    href: "/topics/react",
    icon: ChartPieIcon,
  },
  {
    name: "JavaScript",
    description: "Cover ES6+ features, closures, and event loop intricacies.",
    href: "/topics/javascript",
    icon: ChartPieIcon,
  },
  {
    name: "TypeScript",
    description: "JavaScript with types",
    href: "/topics/typescript",
    icon: ChartPieIcon,
  },
  {
    name: "HTML",
    description: "Webpage structure essentials",
    href: "/topics/html",
    icon: ChartPieIcon,
  },
  {
    name: "CSS",
    description: "Styling & layout basics",
    href: "/topics/css",
    icon: ChartPieIcon,
  },
];
const callsToAction = [
  { name: "Sign up", href: "#", icon: PlayCircleIcon },
  { name: "Log in", href: "#", icon: PhoneIcon },
];
const company = [
  {
    name: "About us",
    href: "/about",
    description:
      "Learn more about our company values and mission to empower others",
  },
  {
    name: "Sponsors",
    href: "/sponsors",
    description: "Looking for sponsorships",
  },
  {
    name: "Support",
    href: "/support",
    description:
      "Get in touch with our dedicated support team or reach out on our community forums",
  },
  {
    name: "Legal",
    href: "/legal/terms",
    description: "Legal terms and privacy",
  },
];

export default function Headerv2() {
  const { user } = useUser();
  const isSubscribed = useIsSubscribed();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header>
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
        aria-label="Global"
      >
        <div className="flex items-center align-middle lg:flex-1">
          <a href="/" className="-m-1.5 p-1.5">
            <span className="sr-only">ReactStudyKit</span>
            <Image
              alt="ReactStudyKit logo"
              src="/logo.png"
              width={32}
              height={32}
            />
          </a>
          <span className="text-white">ReactStudyKit</span>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        <PopoverGroup className="hidden lg:flex lg:gap-x-12">
          <a
            href="/dashboard"
            className="text-sm font-semibold leading-6 text-white"
          >
            Dashboard
          </a>
          <Popover className="relative">
            <PopoverButton className="flex items-center gap-x-1 text-sm font-semibold leading-6 text-white">
              Topics
              <ChevronDownIcon
                className="h-5 w-5 flex-none text-gray-400"
                aria-hidden="true"
              />
            </PopoverButton>

            <Transition
              enter="transition ease-out duration-200"
              enterFrom="opacity-0 translate-y-1"
              enterTo="opacity-100 translate-y-0"
              leave="transition ease-in duration-150"
              leaveFrom="opacity-100 translate-y-0"
              leaveTo="opacity-0 translate-y-1"
            >
              <PopoverPanel className="absolute -left-8 top-full z-10 mt-3 w-screen max-w-md overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-gray-900/5">
                <div className="p-4">
                  {topics.map((item) => (
                    <div
                      key={item.name}
                      className="group relative flex gap-x-6 rounded-lg p-4 text-sm leading-6 hover:bg-gray-50"
                    >
                      <div className="mt-1 flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white">
                        <SVGIcon name={item.name} />
                      </div>
                      <div className="flex-auto">
                        <a
                          href={item.href}
                          className="block font-semibold text-gray-900"
                        >
                          {item.name}
                          <span className="absolute inset-0" />
                        </a>
                        <p className="mt-1 text-gray-600">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="items-centerdivide-x flex justify-center divide-gray-900/5 bg-gray-50">
                  <a
                    href={"/topics"}
                    className="flex items-center justify-center gap-x-2.5 p-3 text-sm font-semibold leading-6 text-gray-900 hover:bg-gray-100"
                  >
                    Go to all Topics -&gt;
                  </a>
                </div>
              </PopoverPanel>
            </Transition>
          </Popover>

          <a
            href="/flashcards"
            className="text-sm font-semibold leading-6 text-white"
          >
            Flashcards
          </a>
          <a
            href="/resources"
            className="text-sm font-semibold leading-6 text-white"
          >
            Resources
          </a>

          <Popover className="relative">
            <PopoverButton className="flex items-center gap-x-1 text-sm font-semibold leading-6 text-white">
              Company
              <ChevronDownIcon
                className="h-5 w-5 flex-none text-gray-400"
                aria-hidden="true"
              />
            </PopoverButton>

            <Transition
              enter="transition ease-out duration-200"
              enterFrom="opacity-0 translate-y-1"
              enterTo="opacity-100 translate-y-0"
              leave="transition ease-in duration-150"
              leaveFrom="opacity-100 translate-y-0"
              leaveTo="opacity-0 translate-y-1"
            >
              <PopoverPanel className="absolute -left-8 top-full z-10 mt-3 w-96 rounded-3xl bg-white p-4 shadow-lg ring-1 ring-gray-900/5">
                {company.map((item) => (
                  <div
                    key={item.name}
                    className="relative rounded-lg p-4 hover:bg-gray-50"
                  >
                    <a
                      href={item.href}
                      className="block text-sm font-semibold leading-6 text-gray-900"
                    >
                      {item.name}
                      <span className="absolute inset-0" />
                    </a>
                    <p className="mt-1 text-sm leading-6 text-gray-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </PopoverPanel>
            </Transition>
          </Popover>
        </PopoverGroup>
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          {/* <a href="#" className="text-sm font-semibold leading-6 text-white">
            Log in <span aria-hidden="true">&rarr;</span>
          </a> */}
          <>
            <Authenticated>
              <div className="flex space-x-4">
                {!isSubscribed && <SubscribeButton text="Upgrade" />}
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
              <a
                href="/"
                className="-m-1.5 flex items-center justify-center p-1.5"
              >
                <span className="sr-only">ReactStudyKit</span>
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
                className="-m-2.5 rounded-md p-2.5 text-black"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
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
                      key={item.name}
                      href={item.href}
                      className="group -mx-3 ml-2 flex items-center gap-x-6 rounded-lg p-3 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                    >
                      <div className="flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white">
                        <SVGIcon name={item.name} />
                      </div>
                      {item.name}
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

                  {/* {company.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                    >
                      {item.name}
                    </a>
                  ))} */}
                </div>
                {/* <div className="py-6">
                  <a
                    href="#"
                    className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50"
                  >
                    Log in
                  </a>
                </div> */}
              </div>
            </div>
          </div>
          <div className="sticky bottom-0 grid grid-cols-2 divide-x divide-gray-900/5 bg-gray-50 text-center">
            {/* {callsToAction.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="p-3 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-100"
              >
                {item.name}
              </a>
            ))} */}

            <div className="w-full">
              {!isSubscribed && (
                <SubscribeButton
                  className="w-full p-3 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-100"
                  text="Upgrade"
                />
              )}
            </div>
            <div className="flex w-full justify-center align-middle text-black">
              <Unauthenticated>
                <SignInButton mode="modal" />
              </Unauthenticated>
              <Authenticated>
                <UserButton afterSignOutUrl="/" />
              </Authenticated>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  );
}
