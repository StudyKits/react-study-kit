"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import FlickeringGrid from "@/components/magicui/flickering-grid";
import Ripple from "@/components/magicui/ripple";
import Safari from "@/components/safari";
import Section from "@/components/section";
import { cn } from "@/lib/utils";

const features = [
  {
    title: "Cheat Sheets & Quick Guides",
    description:
      "Access comprehensive cheat sheets and quick reference guides covering essential React concepts, hooks, patterns, and best practices. Perfect for both quick lookups during development and exam preparation.",
    className: "hover:bg-red-500/10 transition-all duration-500 ease-out",
    content: (
      <>
        <Image
          src="/guide-preview.png"
          alt="Guide preview"
          width={800}
          height={600}
          className="-mb-32 mt-4 max-h-64 w-full select-none px-4 drop-shadow-[0_0_28px_rgba(0,0,0,.1)] transition-all duration-300 group-hover:translate-y-[-10px]"
        />
      </>
    ),
  },
  {
    title: "Interactive Flashcards",
    description:
      "Learn React concepts through engaging digital flashcards that combine theory with hands-on learning. Test your knowledge, reinforce key concepts, and build confidence through active recall.",
    className:
      "order-3 xl:order-none hover:bg-blue-500/10 transition-all duration-500 ease-out",
    content: (
      <Image
        src="/flashcards-preview.png"
        alt="Flashcards preview"
        width={800}
        height={600}
        className="-mb-32 mt-4 max-h-64 w-full select-none px-4 drop-shadow-[0_0_28px_rgba(0,0,0,.1)] transition-all duration-300 group-hover:translate-y-[-10px]"
      />
    ),
  },
  {
    title: "Structured Learning Circuits",
    description:
      "Progress through focused learning paths called Circuits, each designed to master specific areas of React development. From state management to performance optimization, follow a clear roadmap to expertise.",
    className:
      "md:row-span-2 hover:bg-orange-500/10 transition-all duration-500 ease-out min-h-[800px]",
    content: (
      <>
        <FlickeringGrid
          className="absolute inset-0 z-0 [mask:radial-gradient(circle_at_center,#fff_400px,transparent_0)]"
          squareSize={4}
          gridGap={6}
          color="#000"
          maxOpacity={0.1}
          flickerChance={0.1}
          height={800}
          width={800}
        />
        <Image
          src="/circuits-preview.png"
          alt="Circuits preview"
          width={800}
          height={600}
          className="mt-8 h-auto w-full select-none transition-all duration-300 group-hover:translate-x-[-10px]"
        />
      </>
    ),
  },
  {
    title: "Weekly Updated Content",
    description:
      "New challenges and Circuit content added weekly, keeping you up-to-date with the evolving React ecosystem. Learn at your own pace with bite-sized, focused modules.",
    className:
      "flex-row order-4 md:col-span-2 md:flex-row xl:order-none hover:bg-green-500/10 transition-all duration-500 ease-out",
    content: (
      <>
        <Ripple className="absolute -bottom-full" />
        <Safari
          src={`/codePlaygroundMarketingPage.png`}
          url="https://reactstudykit.com/challengesi"
          className="-mb-32 mt-4 max-h-64 w-full select-none px-4 drop-shadow-[0_0_28px_rgba(0,0,0,.1)] transition-all duration-300 group-hover:translate-y-[-10px]"
        />
      </>
    ),
  },
];

export default function Component() {
  return (
    <Section
      title="Your Learning Companion"
      subtitle="Level Up Your Web Development Skills"
      description="Skip the theoretical lectures. ReactStudyKit offers focused, practical learning tools designed by developers who understand what skills matter in real engineering work."
      className="bg-neutral-100 dark:bg-neutral-900"
    >
      <div className="mx-auto mt-16 grid max-w-sm grid-cols-1 gap-6 text-gray-500 md:max-w-3xl md:grid-cols-2 md:grid-rows-3 xl:max-w-6xl xl:auto-rows-fr xl:grid-cols-3 xl:grid-rows-2">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            className={cn(
              "group relative items-start overflow-hidden rounded-2xl bg-neutral-50 p-6 dark:bg-neutral-800",
              feature.className,
            )}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              type: "spring",
              stiffness: 100,
              damping: 30,
              delay: index * 0.1,
            }}
            viewport={{ once: true }}
          >
            <div>
              <h3 className="mb-2 font-semibold text-primary">
                {feature.title}
              </h3>
              <p className="text-foreground">{feature.description}</p>
            </div>
            {feature.content}
            <div className="pointer-events-none absolute bottom-0 left-0 h-16 w-full bg-gradient-to-t from-neutral-50 dark:from-neutral-900"></div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
