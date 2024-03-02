"use client";

import { useState } from "react";

import { useRouter, useSearchParams } from "next/navigation";
import * as SiIcons from "react-icons/si";

import { Button } from "@/components/ui/button";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { Topic } from "@/lib/types";
import { cn } from "@/lib/utils";

import QuestionsTable from "./questionsTable";

export default function StudyPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [selectedTopic, setSelectedTopic] = useState<string>("React");

  const topics: Topic[] = [
    {
      name: "React",
      icon: SiIcons.SiReact,
      questions: [
        {
          id: 1,
          title: "Click me",
          description:
            "A component containing a button called click me that logs 'clicked' to the console",
          difficulty: "Easy",
          topic: "React",
          completed: true,
          lastViewed: "2023-08-20",
          numberOfAttempts: 2,
          href: "/topics/react/click-me",
          status: "Not completed",
        },
        {
          id: 2,
          title: "Counter",
          description: "A component that implements a simple counter",
          difficulty: "Medium",
          topic: "React",
          completed: false,
          lastViewed: "2023-08-22",
          numberOfAttempts: 3,
          href: "/topics/react/counter",
          status: "Complete",
        },
        {
          id: 3,
          title: "Todo List",
          description: "A component that renders a todo list",
          difficulty: "Hard",
          topic: "React",
          completed: false,
          lastViewed: "2023-08-25",
          numberOfAttempts: 1,
          href: "/topics/react/todo-list",
          status: "Attempted",
        },
      ],
    },
    {
      name: "HTML",
      icon: SiIcons.SiHtml5,
      questions: [
        {
          id: 1,
          title: "Basic Page Structure",
          description: "Create a basic HTML page structure",
          difficulty: "Easy",
          topic: "HTML",
          completed: true,
          lastViewed: "2023-08-15",
          numberOfAttempts: 1,
          href: "/topics/html/basic-page-structure",
        },
        {
          id: 2,
          title: "Forms",
          description: "Create a form with input validation",
          difficulty: "Medium",
          topic: "HTML",
          completed: false,
          lastViewed: "2023-08-18",
          numberOfAttempts: 2,
          href: "/topics/html/forms",
        },
        {
          id: 3,
          title: "Audio and Video",
          description: "Embed audio and video in a webpage",
          difficulty: "Hard",
          topic: "HTML",
          completed: false,
          lastViewed: "2023-08-21",
          numberOfAttempts: 3,
          href: "/topics/html/audio-and-video",
        },
      ],
    },
    {
      name: "CSS",
      icon: SiIcons.SiCss3,
      questions: [
        {
          id: 1,
          title: "Box Model",
          description: "Explain and demonstrate the CSS box model",
          difficulty: "Easy",
          topic: "CSS",
          completed: true,
          lastViewed: "2023-08-10",
          numberOfAttempts: 1,
          href: "/topics/css/box-model",
        },
        {
          id: 2,
          title: "Flexbox",
          description: "Create a layout using CSS flexbox",
          difficulty: "Medium",
          topic: "CSS",
          completed: false,
          lastViewed: "2023-08-12",
          numberOfAttempts: 2,
          href: "/topics/css/flex-box",
        },
        {
          id: 3,
          title: "Grid",
          description: "Create a layout using CSS grid",
          difficulty: "Hard",
          topic: "CSS",
          completed: false,
          lastViewed: "2023-08-14",
          numberOfAttempts: 3,
          href: "/topics/css/grid",
        },
      ],
    },
    {
      name: "JavaScript",
      icon: SiIcons.SiJavascript,
      questions: [
        {
          id: 1,
          title: "Variables",
          description: "Demonstrate the use of let, const, and var",
          difficulty: "Easy",
          topic: "JavaScript",
          completed: true,
          lastViewed: "2023-07-30",
          numberOfAttempts: 1,
          href: "/topics/javascript/variables",
        },
        {
          id: 2,
          title: "Promises",
          description: "Explain and demonstrate JavaScript Promises",
          difficulty: "Medium",
          topic: "JavaScript",
          completed: false,
          lastViewed: "2023-08-01",
          numberOfAttempts: 2,
          href: "/topics/javascript/promises",
        },
        {
          id: 3,
          title: "Async/Await",
          description: "Demonstrate how to use async/await in JavaScript",
          difficulty: "Hard",
          topic: "JavaScript",
          completed: false,
          lastViewed: "2023-08-05",
          numberOfAttempts: 3,
          href: "/topics/javascript/async-await",
        },
      ],
    },
    {
      name: "TypeScript",
      icon: SiIcons.SiTypescript,
      questions: [
        {
          id: 1,
          title: "Basic Types",
          description: "Explain the basic types in TypeScript",
          difficulty: "Easy",
          topic: "TypeScript",
          completed: true,
          lastViewed: "2023-07-25",
          numberOfAttempts: 1,
          href: "/topics/typescript/basic-types",
        },
        {
          id: 2,
          title: "Interfaces",
          description:
            "Demonstrate how to define and use interfaces in TypeScript",
          difficulty: "Medium",
          topic: "TypeScript",
          completed: false,
          lastViewed: "2023-07-27",
          numberOfAttempts: 2,
          href: "/topics/typescript/interfaces",
        },
        {
          id: 3,
          title: "Generics",
          description:
            "Explain and demonstrate the use of generics in TypeScript",
          difficulty: "Hard",
          topic: "TypeScript",
          completed: false,
          lastViewed: "2023-07-29",
          numberOfAttempts: 3,
          href: "/topics/typescript/generics",
        },
      ],
    },
  ];

  const topicData =
    topics.find((topic) => topic.name === selectedTopic) || topics[0];

  return (
    <ResizablePanelGroup
      direction="horizontal"
      className="min-h-[200px] rounded-lg border"
    >
      <ResizablePanel defaultSize={25} minSize={25} maxSize={50}>
        <div className="flex h-full flex-col items-start gap-10 p-6">
          <div className="w-full space-y-5">
            <div className="text-xl font-semibold">Topics</div>
            <div className="w-full space-y-4">
              {topics.map((topic) => (
                <Button
                  key={topic.name}
                  variant="ghost"
                  className={cn(
                    "flex h-full w-full justify-start space-x-4 text-lg",
                    selectedTopic === topic.name && "bg-blue-600",
                  )}
                  onClick={() => setSelectedTopic(topic.name)}
                >
                  <topic.icon
                    className="h-14 w-14 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col space-y-1 text-start">
                    <div className="text-sm">{topic.name}</div>
                    <div className="text-xs">3 questions</div>
                  </div>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={75}>
        <div className="flex h-full flex-col gap-10 p-6">
          <QuestionsTable data={topicData.questions} />
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
