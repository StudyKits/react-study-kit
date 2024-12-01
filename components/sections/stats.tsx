"use client";

import { useEffect, useRef } from "react";

import { motion, useInView, useSpring, useTransform } from "framer-motion";

import { Card, CardContent } from "@/components/ui/card";
import { challengesList } from "@/content/challenges/challengesList";
import { circuitsList } from "@/content/challenges/circuitsList";

const stats = [
  { value: challengesList.length, label: "Challenges" },
  {
    value: Object.values(circuitsList).filter(
      (circuit) => circuit.status === "active",
    ).length,
    label: "Circuits",
  },
  { value: 143, label: "Flashcards" },
  { value: 25, label: "Guides and Cheatsheets" },
];

export function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="stats" ref={ref}>
      <div className="container px-4 py-12 md:px-6 md:py-24">
        <div className="mx-auto space-y-4 py-6 text-center">
          <h2 className="font-mono text-[14px] font-medium tracking-tight text-primary">
            STATS
          </h2>
          <h4 className="mx-auto mb-2 max-w-3xl text-balance text-[42px] font-medium tracking-tighter">
            New content added weekly
          </h4>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
          {stats.map((stat, index) => (
            <AnimatedCard
              key={index}
              value={stat.value}
              label={stat.label}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
interface AnimatedCardProps {
  value: number;
  label: string;
  isInView: boolean;
}

function AnimatedCard({ value, label, isInView }: AnimatedCardProps) {
  const spring = useSpring(0, { duration: 2000 });
  const displayValue = useTransform(spring, (current) =>
    Math.floor(current).toLocaleString(),
  );

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, spring, value]);

  return (
    <Card className="border-none shadow-none">
      <CardContent className="p-4 text-center">
        <motion.div
          className="mb-2 text-4xl font-bold md:text-5xl"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          <motion.span>{displayValue}</motion.span>
          {value > 1000 && "+"}
        </motion.div>
        <div className="text-sm text-muted-foreground md:text-base">
          {label}
        </div>
      </CardContent>
    </Card>
  );
}
