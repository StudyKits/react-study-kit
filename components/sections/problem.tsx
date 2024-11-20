import { Brain, Shield, Zap } from "lucide-react";

import BlurFade from "@/components/magicui/blur-fade";
import Section from "@/components/section";
import { Card, CardContent } from "@/components/ui/card";

const problems = [
  {
    title: "Keeping Skills Current",
    description:
      "With rapidly evolving tech stacks and frameworks, engineers struggle to stay relevant while balancing full-time work responsibilities.",
    icon: Brain,
  },
  {
    title: "Theory vs. Real-World Gap",
    description:
      "Traditional learning platforms focus on algorithmic puzzles, missing the practical skills needed for actual software engineering work.",
    icon: Zap,
  },
  {
    title: "Learning in Isolation",
    description:
      "Self-studying can be demotivating and inefficient. Engineers need a supportive community to share knowledge and stay accountable.",
    icon: Shield,
  },
];

export default function Component() {
  return (
    <Section
      title="Real Challenges, Real Solutions"
      subtitle="Software engineering is evolving fast. Keep up without burning out."
    >
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
        {problems.map((problem, index) => (
          <BlurFade key={index} delay={0.2 + index * 0.2} inView>
            <Card className="border-none bg-background shadow-none">
              <CardContent className="space-y-4 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <problem.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{problem.title}</h3>
                <p className="text-muted-foreground">{problem.description}</p>
              </CardContent>
            </Card>
          </BlurFade>
        ))}
      </div>
    </Section>
  );
}
