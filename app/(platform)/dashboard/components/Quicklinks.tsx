import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface QuickLink {
  path: string;
  title: string;
  description?: string;
}

const quickLinks: QuickLink[] = [
  {
    title: "Library",
    description:
      "Dive into a wide range of topics from CSS to TypeScript. Explore tutorials, challenges, and in-depth articles tailored to all levels. Perfect your skills, one topic at a time.",
    path: "/library",
  },
  {
    title: "Flashcards",
    description:
      "Boost your memory and reinforce learning with our interactive flashcards. Covering key concepts across all topics, they're your go-to tool for quick revisions and mastering the fundamentals.",
    path: "/flashcards",
  },
  {
    title: "Cheat Sheets",
    description:
      "Access an extensive collection of resources including documentation, best practices, and cutting-edge tools. Elevate your development workflow and stay updated with the latest in web technologies.",
    path: "resources/cheat-sheets",
  },
];

export default function QuickLinks() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {quickLinks.map(({ path, title, description }) => (
        <Card key={title} className="flex flex-col">
          <CardHeader>
            <CardTitle>{title}</CardTitle>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-sm text-muted-foreground">{description}</p>
          </CardContent>
          <CardContent className="pt-0">
            <Link
              href={path}
              className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
              Learn More
            </Link>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
