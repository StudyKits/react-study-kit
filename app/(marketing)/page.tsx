"use client";

import {
  ArrowDownOnSquareIcon,
  ArrowPathIcon,
  BriefcaseIcon,
  ChartBarIcon,
  CheckCircleIcon,
  ClipboardDocumentListIcon,
  CommandLineIcon,
  LifebuoyIcon,
} from "@heroicons/react/20/solid";
import { UsersIcon } from "@heroicons/react/24/outline";
// eslint-disable-next-line import/order
import Image from "next/image";

import { useRouter } from "next/navigation";
import { useFeatureFlagEnabled } from "posthog-js/react";

import Banner from "@/components/Banner";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import GradualSpacing from "@/components/magicui/gradual-spacing";
import SparklesText from "@/components/magicui/sparkles-text";
import TypingAnimation from "@/components/magicui/typing-animation";
import Pricing from "@/components/Pricing";
import Stats from "@/components/Stats";
import SVGIcon from "@/components/SVGIcon";
import { Button } from "@/components/ui/button";

const primaryFeatures = [
  {
    name: "Interactive Code Editor",
    description:
      "Practice your React coding skills with our built-in code editor. Write code, run tests, and get immediate feedback on your solutions.",
    href: "#",
    icon: CommandLineIcon,
  },
  {
    name: "Custom Flashcard Decks",
    description:
      "Create and customize flashcard decks on React, JavaScript, TypeScript, HTML, and CSS to test your knowledge and prepare for technical interviews.",
    href: "#",
    icon: ArrowDownOnSquareIcon,
  },
  {
    name: "Community Collaboration (Coming Soon...)",
    description:
      "Join a community of learners, share your flashcard decks, get insights from others, and collaborate to conquer interview challenges together.",
    href: "#",
    icon: UsersIcon,
  },
];

const secondaryFeatures = [
  {
    name: "Curated Interview Questions",
    description:
      "Get access to a curated list of questions that cover beginner to advanced topics, ensuring a comprehensive preparation journey.",
    icon: ClipboardDocumentListIcon,
  },
  {
    name: "Resume Guidance",
    description:
      "Craft an impressive resume with our guidance and tips tailored for React engineers looking to stand out in the job market.",
    icon: BriefcaseIcon,
  },
  {
    name: "Automated Tests",
    description:
      "Validate your solutions with automated tests that simulate real-world review processes, helping you write cleaner and more efficient code.",
    icon: CheckCircleIcon,
  },
  {
    name: "Up-to-date Materials",
    description:
      "Our materials are regularly updated to reflect the latest trends and best practices in the React ecosystem, keeping you current and informed.",
    icon: ArrowPathIcon,
  },
  {
    name: "Progress Tracking",
    description:
      "Monitor your learning progress with personalized dashboards that track your study habits, problem-solving skills, and overall progress.",
    icon: ChartBarIcon,
  },
  {
    name: "Expert Support",
    description:
      "Have a question or stuck on a problem? Our expert mentors are ready to assist you with personalized support and advice.",
    icon: LifebuoyIcon,
  },
];

const bannerMessages = [
  {
    text: "Join our free beta and shape our learning platform with your feedback!",
  },
  { text: "New features added weekly!" },
  { text: "Check out our flashcards feature!", url: "/flashcards" },
  { text: "Click here  to check out helpful resources!", url: "/resources" },
];

export default function MarketingPage() {
  const router = useRouter();

  const flagMarketingPagePricingSection = useFeatureFlagEnabled(
    "marketing-page-pricing-section",
  );
  const flagMarketingPageStatsSection = useFeatureFlagEnabled(
    "marketing-page-stats-section",
  );

  return (
    <div className="">
      <Banner
        message={bannerMessages}
        type="banner-promotions"
        dismissible={false}
        timer={30000}
      />
      <Header />
      {/* Main content */}
      <main className="pb-24">
        {/* Hero section */}

        <div className="relative isolate overflow-hidden">
          <svg
            className="light:hidden absolute inset-0 -z-10 h-full w-full stroke-white/10 [mask-image:radial-gradient(100%_100%_at_top_right,white,transparent)]"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="983e3e4c-de6d-4c3f-8d64-b9761d1534cc"
                width={200}
                height={200}
                x="50%"
                y={-1}
                patternUnits="userSpaceOnUse"
              >
                <path d="M.5 200V.5H200" fill="none" />
              </pattern>
            </defs>
            <svg x="50%" y={-1} className="overflow-visible fill-gray-800/20">
              <path
                d="M-200 0h201v201h-201Z M600 0h201v201h-201Z M-400 600h201v201h-201Z M200 800h201v201h-201Z"
                strokeWidth={0}
              />
            </svg>
            <rect
              width="100%"
              height="100%"
              strokeWidth={0}
              fill="url(#983e3e4c-de6d-4c3f-8d64-b9761d1534cc)"
            />
          </svg>
          <div
            className="absolute left-[calc(50%-4rem)] top-10 -z-10 transform-gpu blur-3xl sm:left-[calc(50%-18rem)] lg:left-48 lg:top-[calc(50%-30rem)] xl:left-[calc(50%-24rem)]"
            aria-hidden="true"
          >
            <div
              className="aspect-[1108/632] w-[69.25rem] bg-gradient-to-r from-[#80caff] to-[#4f46e5] opacity-20"
              style={{
                clipPath:
                  "polygon(73.6% 51.7%, 91.7% 11.8%, 100% 46.4%, 97.4% 82.2%, 92.5% 84.9%, 75.7% 64%, 55.3% 47.5%, 46.5% 49.4%, 45% 62.9%, 50.3% 87.2%, 21.3% 64.1%, 0.1% 100%, 5.4% 51.1%, 21.4% 63.9%, 58.9% 0.2%, 73.6% 51.7%)",
              }}
            />
          </div>
          <div className="mx-auto max-w-7xl px-6 pb-24 pt-10 sm:pb-40 lg:flex lg:px-8 lg:pt-40">
            <div className="mx-auto my-auto max-w-2xl flex-shrink-0 lg:mx-0 lg:max-w-xl lg:pt-8">
              <h1 className="mt-10 text-4xl font-bold tracking-tight dark:text-white sm:text-6xl">
                Elevate Your Skills with ReactStudyKit!
              </h1>
              <TypingAnimation
                className="mt-6 text-left text-lg leading-8 text-muted-foreground"
                duration={20}
                text="Step into a world where keeping your React skills sharp is not
                just a goal, but a fun and engaging journey. Whether it’s
                brushing up on the basics or tackling advanced topics,
                we've got the comprehensive toolkit to refine your
                experitise and stay impactful on your team (and interview
                ready)."
              />

              <div className="mt-10 flex items-center gap-x-6">
                <Button variant="default">
                  <a href="/topics/react">Try a challenge</a>
                </Button>
                <Button variant="ghost">
                  <a href="/flashcards">
                    Try flashcards <span aria-hidden="true">→</span>
                  </a>
                </Button>
              </div>
            </div>
            <div className="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mr-0 lg:mt-0 lg:max-w-none lg:flex-none xl:ml-32">
              <div className="max-w-3xl flex-none cursor-pointer sm:max-w-5xl lg:max-w-none">
                <Image
                  src="/flashcardsScreenshot2.png"
                  alt="App screenshot"
                  width={2432}
                  height={1442}
                  className="w-[76rem] rounded-md bg-white/5 shadow-2xl ring-1 ring-white/10"
                  onClick={() =>
                    router.push("/flashcards", {
                      scroll: false,
                    })
                  }
                />
              </div>
            </div>
          </div>
        </div>

        {/* Question Types Section */}
        <div className="mx-auto mt-8 max-w-7xl px-6 sm:mt-16 lg:px-8">
          <h2 className="text-center text-lg font-semibold leading-8 dark:text-white">
            Elevate Your Code: Tackle Web Dev with Engaging Challenges!
          </h2>
          <div className="mx-auto mt-10 grid max-w-lg grid-cols-1 items-center justify-center gap-x-8 gap-y-10 sm:max-w-xl sm:grid-cols-3 sm:gap-x-10 lg:mx-0 lg:max-w-none lg:grid-cols-5">
            <div className="flex flex-col items-center">
              <SVGIcon name="react" />
              <span className="mt-2 text-sm text-muted-foreground">React</span>
            </div>
            <div className="flex flex-col items-center">
              <SVGIcon name="typeScript" />
              <span className="mt-2 text-sm text-muted-foreground">
                TypeScript
              </span>
            </div>
            <div className="flex flex-col items-center">
              <SVGIcon name="javaScript" />
              <span className="mt-2 text-sm text-muted-foreground">
                JavaScript
              </span>
            </div>
            {/* HTML Icon */}
            <div className="flex flex-col items-center">
              <SVGIcon name="html" />
              <span className="mt-2 text-sm text-muted-foreground">HTML</span>
            </div>
            {/* CSS Icon */}
            <div className="flex flex-col items-center">
              <SVGIcon name="css" />
              <span className="mt-2 text-sm text-muted-foreground">CSS</span>
            </div>
          </div>
        </div>

        {/* Feature section */}
        <div
          className="mx-auto mt-32 max-w-7xl px-6 sm:mt-56 lg:px-8"
          id="features"
        >
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-base font-semibold leading-7 text-primary">
              Your React Studying Begins Here
            </h2>
            <GradualSpacing
              className="mt-2 text-3xl font-bold tracking-tight dark:text-white sm:text-4xl"
              text="All the tools you need to excel in React"
            />
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              From foundational concepts to advanced topics, ReactStudyKit
              offers an expansive suite of learning materials, interactive
              coding challenges, and community support to accelerate your
              journey to becoming a React expert.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              {primaryFeatures.map((feature) => (
                <div key={feature.name} className="flex flex-col">
                  <dt className="text-base font-semibold leading-7 dark:text-white">
                    <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                      <feature.icon
                        className="h-6 w-6 text-white"
                        aria-hidden="true"
                      />
                    </div>
                    {feature.name}
                  </dt>
                  <dd className="mt-1 flex flex-auto flex-col text-base leading-7 text-muted-foreground">
                    <p className="flex-auto">{feature.description}</p>
                    {/* <p className="mt-6">
                      <a
                        href={feature.href}
                        className="text-sm font-semibold leading-6 text-primary"
                      >
                        Learn more <span aria-hidden="true">→</span>
                      </a>
                    </p> */}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Code Playground section */}
        <div className="mt-32 sm:mt-56" id="code-playground">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl sm:text-center">
              <h2 className="text-base font-semibold leading-7 text-primary">
                Integrated Development Environment
              </h2>
              <SparklesText
                className="mt-2 text-3xl tracking-tight dark:text-white sm:text-4xl"
                text="Code, Test, and Deploy – All in One Place"
              />
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Our powerful online IDE allows you to write, test, and view
                results directly in your browser. Practice React development
                with instant feedback, no setup required.
              </p>
            </div>
          </div>
          <div className="relative overflow-hidden pt-16">
            <div className="mx-auto max-w-7xl cursor-pointer px-6 lg:px-8">
              <Image
                src="/codePlaygroundMarketingPage.png"
                alt="Code Playground screenshot"
                className="rounded-xl mb-[-12%] shadow-2xl ring-1 ring-white/10"
                width={2432}
                height={1442}
                onClick={() =>
                  router.push("/topics/react/local-storage-input", {
                    scroll: false,
                  })
                }
              />
              <div className="relative" aria-hidden="true">
                <div className="absolute -inset-x-20 bottom-0 bg-gradient-to-t from-gray-900 pt-[7%]" />
              </div>
            </div>
          </div>
          <div className="mx-auto mt-16 max-w-7xl px-6 sm:mt-20 md:mt-24 lg:px-8">
            <dl className="mx-auto grid max-w-2xl grid-cols-1 gap-x-6 gap-y-10 text-base leading-7 text-muted-foreground sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
              {secondaryFeatures.map((feature) => (
                <div key={feature.name} className="relative pl-9">
                  <dt className="inline font-semibold dark:text-white">
                    <feature.icon
                      className="absolute left-1 top-1 h-5 w-5 text-primary"
                      aria-hidden="true"
                    />
                    {feature.name}.{" "}
                  </dt>
                  <dd className="inline">{feature.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Stats */}
        {flagMarketingPageStatsSection && <Stats />}

        {/* Pricing */}
        {flagMarketingPagePricingSection && <Pricing />}
      </main>
      {/* Footer  */}
      <Footer />
    </div>
  );
}
