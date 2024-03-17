"use client";

import { useEffect, useState } from "react";

import {
  Bars3Icon,
  InboxStackIcon,
  LightBulbIcon,
  NewspaperIcon,
  PencilIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";
import { MDXProvider } from "@mdx-js/react";
import { useParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { QuestionConfiguration } from "@/lib/types";
import MDXQuestion from "@/mdx/click-me.mdx";

import CodePlayground from "./CodePlayground";

export default function QuestionPage() {
  const [activeTab, setActiveTab] = useState("description");

  const { topic, question } = useParams<{ topic: "react"; question: string }>();
  const [currentConfig, setCurrentConfig] =
    useState<QuestionConfiguration | null>(null);

  useEffect(() => {
    async function fetchQuestionConfig() {
      try {
        const configModule = await import(
          `../../../../../lib/questions/${topic}/${question}`
        );
        setCurrentConfig(configModule.default);
      } catch (error) {
        console.error("Failed to fetch question configuration:", error);
      }
    }

    fetchQuestionConfig();
  }, [topic, question]);

  if (!currentConfig) {
    return (
      <div className="flex h-screen items-center justify-center">
        <LoadingSpinner size={50} />
      </div>
    );
  }

  return (
    <ResizablePanelGroup direction="horizontal" className="rounded-lg border">
      <ResizablePanel defaultSize={40}>
        <div className="m-2 h-screen overflow-auto">
          <div className="flex h-10 items-center justify-between bg-zinc-900 sm:rounded-t-lg">
            <div className="flex">
              {/* Left menu */}
              <Button variant={"ghost"}>
                <PlusIcon className="h-5 w-5 text-zinc-300" />
              </Button>
            </div>

            <div className="flex overflow-auto">
              {/* Center menu */}
              <Button
                className={
                  activeTab === "description"
                    ? "font-bold text-white"
                    : "text-zinc-300"
                }
                variant="ghost"
                onClick={() => setActiveTab("description")}
              >
                <NewspaperIcon className="m-2 h-4 w-4" />
                Description
              </Button>
              <Button
                className={
                  activeTab === "notes"
                    ? "font-bold text-white"
                    : "text-zinc-300"
                }
                variant="ghost"
                onClick={() => setActiveTab("notes")}
              >
                <PencilIcon className="m-2 h-4 w-4" />
                Notes
              </Button>
              <Button
                className={
                  activeTab === "solutions"
                    ? "font-bold text-white"
                    : "text-zinc-300"
                }
                variant="ghost"
                onClick={() => setActiveTab("solutions")}
              >
                <LightBulbIcon className="m-2 h-4 w-4" />
                Solutions
              </Button>
              <Button
                className={
                  activeTab === "submissions"
                    ? "font-bold text-white"
                    : "text-zinc-300"
                }
                variant="ghost"
                onClick={() => setActiveTab("submissions")}
              >
                <InboxStackIcon className="m-2 h-4 w-4" />
                Submissions
              </Button>
            </div>

            <div className="flex">
              {/* Right menu */}
              <Button variant={"ghost"}>
                <Bars3Icon className="h-5 w-5 text-zinc-300" />
              </Button>
            </div>
          </div>

          <div className="">
            <MDXProvider>
              <div className="markdown-body p-4">
                <MDXQuestion />
              </div>
            </MDXProvider>
          </div>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={60}>
        <CodePlayground
          files={currentConfig.files}
          customSetup={currentConfig.customSetup}
          template={currentConfig.template}
        />
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
