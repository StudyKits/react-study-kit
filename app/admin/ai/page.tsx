"use client";

import { useEffect, useRef, useState } from "react";

import { type CoreMessage } from "ai";
import { Loader2 } from "lucide-react";

import { continueConversation } from "@/app/actions";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";

export default function EnhancedCodeChat() {
  const [messages, setMessages] = useState<CoreMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const newMessages: CoreMessage[] = [
      ...messages,
      { content: input, role: "user" },
    ];

    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const result = await continueConversation(newMessages);
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          role: "assistant",
          content: typeof result === "string" ? result : JSON.stringify(result),
        },
      ]);
    } catch (error) {
      console.error("Error in conversation:", error);
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          role: "assistant",
          content: "Sorry, there was an error processing your request.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const formatMessage = (content: unknown): React.ReactNode => {
    if (typeof content !== "string") {
      return JSON.stringify(content);
    }

    const codeBlockRegex = /```(?:(\w+)\n)?([\s\S]*?)```/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = codeBlockRegex.exec(content)) !== null) {
      if (match.index > lastIndex) {
        parts.push(content.slice(lastIndex, match.index));
      }
      const [, language, code] = match;
      parts.push({ type: "code", language, code });
      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < content.length) {
      parts.push(content.slice(lastIndex));
    }

    return parts.map((part, index) => {
      if (typeof part === "string") {
        return (
          <p key={index} className="whitespace-pre-wrap">
            {part}
          </p>
        );
      } else {
        return (
          <pre
            key={index}
            className="rounded my-2 overflow-x-auto bg-primary p-2 text-black"
          >
            <code className={part.language ? `language-${part.language}` : ""}>
              {part.code}
            </code>
          </pre>
        );
      }
    });
  };

  return (
    <Card className="mx-auto my-8 h-full w-full max-w-4xl">
      <CardHeader>
        <CardTitle>Code Review Chat</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="mb-4 h-[50vh] pr-4" ref={scrollAreaRef}>
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"} mb-4`}
            >
              <div
                className={`flex items-start ${m.role === "user" ? "flex-row-reverse" : "flex-row"} max-w-[80%]`}
              >
                <Avatar className="h-8 w-8">
                  <AvatarFallback>
                    {m.role === "user" ? "U" : "AI"}
                  </AvatarFallback>
                  <AvatarImage
                    src={
                      m.role === "user" ? "/user-avatar.png" : "/ai-avatar.png"
                    }
                  />
                </Avatar>
                <div
                  className={`mx-2 rounded-lg p-3 ${m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"}`}
                >
                  {formatMessage(m.content)}
                </div>
              </div>
            </div>
          ))}
        </ScrollArea>
      </CardContent>
      <CardFooter>
        <form
          onSubmit={handleSubmit}
          className="flex w-full flex-col space-y-2"
        >
          <Textarea
            className="min-h-[100px] flex-grow resize-y font-mono"
            value={input}
            placeholder="Paste your code or type your message here..."
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
          />
          <Button type="submit" disabled={isLoading} className="self-end">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Thinking...
              </>
            ) : (
              "Send"
            )}
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
