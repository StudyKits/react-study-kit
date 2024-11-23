import {
  ArrowRight,
  BookMarked,
  FileCode,
  FlaskConical,
  Target,
} from "lucide-react";
import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface QuickLink {
  path: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const quickLinks: QuickLink[] = [
  {
    title: "Challenges",
    description:
      "Dive into a wide range of topics from CSS to TypeScript. Perfect your skills, one topic at a time.",
    path: "/challenges",
    icon: <Target className="h-6 w-6" />,
  },
  {
    title: "Flashcards",
    description:
      "Boost your memory with interactive flashcards covering key concepts across all topics.",
    path: "/flashcards",
    icon: <FlaskConical className="h-6 w-6" />,
  },
  {
    title: "Cheat Sheets",
    description:
      "Quick reference guides for documentation, best practices, and cutting-edge tools.",
    path: "/resources/cheat-sheets",
    icon: <FileCode className="h-6 w-6" />,
  },
  {
    title: "Guides",
    description:
      "Step-by-step tutorials from beginner basics to advanced techniques.",
    path: "/resources/guides",
    icon: <BookMarked className="h-6 w-6" />,
  },
];

export default function QuickLinks() {
  return (
    <>
      {quickLinks.map((link) => (
        <Link href={link.path} key={link.title}>
          <Card className="group h-full transition-all hover:bg-accent/50 hover:shadow-md">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xl font-semibold">
                {link.title}
              </CardTitle>
              {link.icon}
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {link.description}
              </p>
              <div className="mt-4 flex items-center text-sm text-primary">
                Learn more
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </>
  );
}
