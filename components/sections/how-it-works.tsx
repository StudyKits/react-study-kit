import { Sparkles, Upload, Zap } from "lucide-react";

import Features from "@/components/features-vertical";
import Section from "@/components/section";

const data = [
  {
    id: 1,
    title: "1. Browse the Library",
    content:
      "Explore our curated collection of web development topics. Filter by HTML, CSS, React, TypeScript, or JavaScript to find exactly what you want to practice.",
    image: "/dashboard.png",
    icon: <Upload className="h-6 w-6 text-primary" />,
  },
  {
    id: 2,
    title: "2. Start Your Challenge",
    content:
      "Select a challenge and dive in. Use the built-in whiteboard for planning, take notes as you work, and test your solution in our interactive playground.",
    image: "/dashboard.png",
    icon: <Zap className="h-6 w-6 text-primary" />,
  },
  {
    id: 3,
    title: "3. Check Your Work",
    content:
      "Preview your solution, review console logs, and run tests to verify your code. Learn from immediate feedback and improve your understanding of key concepts.",
    image: "/dashboard.png",
    icon: <Sparkles className="h-6 w-6 text-primary" />,
  },
];

export default function Component() {
  return (
    <Section title="How it works" subtitle="Just 3 steps to get started">
      <Features data={data} />
    </Section>
  );
}
