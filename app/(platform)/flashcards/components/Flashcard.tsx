import { useState } from "react";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Whiteboard from "@/components/Whiteboard";
import { Flashcardv2 } from "@/lib/types";

interface FlashcardProps {
  card: Flashcardv2;
}

export default function Flashcard({ card }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <Card className="flex h-full w-full flex-col bg-neutral-900 text-white shadow-lg">
      <CardContent className="flex h-full flex-col p-4">
        <div
          className="mb-4 w-full flex-grow cursor-pointer [perspective:1000px]"
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <div
            className={`relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] ${
              isFlipped ? "[transform:rotateY(180deg)]" : ""
            }`}
          >
            <div className="absolute flex h-full w-full items-center justify-center overflow-y-auto rounded-lg bg-neutral-800 p-4 [backface-visibility:hidden]">
              <h2 className="text-center text-2xl font-semibold">
                {card.question}
              </h2>
            </div>
            <div className="absolute flex h-full w-full items-center justify-center overflow-y-auto rounded-lg bg-neutral-700 p-4 [backface-visibility:hidden] [transform:rotateY(180deg)]">
              <p className="text-center text-lg">{card.answer}</p>
            </div>
          </div>
        </div>
        <Tabs defaultValue="whiteboard" className="w-full flex-shrink-0">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="whiteboard">Whiteboard</TabsTrigger>
            <TabsTrigger value="code">Code</TabsTrigger>
            <TabsTrigger value="explanation">Explanation</TabsTrigger>
            <TabsTrigger value="tips">Tips</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
          </TabsList>
          <div className="mt-2 h-96 overflow-y-auto rounded-lg bg-neutral-800 p-2">
            <TabsContent value="whiteboard" className="size-full">
              <Whiteboard />
            </TabsContent>
            <TabsContent value="code">
              {card.code && (
                <SyntaxHighlighter
                  language="javascript"
                  style={vscDarkPlus}
                  className="text-sm"
                >
                  {card.code}
                </SyntaxHighlighter>
              )}
            </TabsContent>
            <TabsContent value="explanation">
              <p className="text-sm">{card.explanation}</p>
            </TabsContent>
            <TabsContent value="tips">
              <ul className="list-inside list-disc space-y-1">
                {card.tips.map((tip: string, index: number) => (
                  <li key={index} className="text-sm">
                    {tip}
                  </li>
                ))}
              </ul>
            </TabsContent>
            <TabsContent value="resources">
              <ul className="space-y-1">
                {card.resources.map(
                  (resource: { url: string; title: string }, index: number) => (
                    <li key={index}>
                      <a
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-sm text-blue-400 hover:underline"
                      >
                        {resource.title}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="ml-1 h-4 w-4"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                          <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
                        </svg>
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </TabsContent>
          </div>
        </Tabs>
      </CardContent>
    </Card>
  );
}
