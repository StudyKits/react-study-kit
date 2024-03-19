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
import { useParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { QuestionConfiguration, topic } from "@/lib/types";

import CodePlayground from "./CodePlayground";
import DynamicMDX from "./DynamicMDX";
const tabs = [
  { key: "description", label: "Description", Icon: NewspaperIcon },
  { key: "notes", label: "Notes", Icon: PencilIcon },
  { key: "solutions", label: "Solutions", Icon: LightBulbIcon },
  { key: "submissions", label: "Submissions", Icon: InboxStackIcon },
];

interface TabButtonProps {
  isActive: boolean;
  label: string;
  icon: React.ElementType;
  onClick: () => void;
}

// TBD - if we use this min more places, extract to separate component if not, can remove wrapper
const TabButton = ({
  isActive,
  label,
  icon: Icon,
  onClick,
}: TabButtonProps) => (
  <Button
    className={isActive ? "font-bold text-white" : "text-zinc-300"}
    variant="ghost"
    onClick={onClick}
  >
    <Icon className="m-2 h-4 w-4" />
    {label}
  </Button>
);

export default function QuestionPage() {
  const [activeTab, setActiveTab] = useState("description");
  const { topic, question } = useParams<{ topic: topic; question: string }>();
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

  const getContentForTab = (tabKey: string) => {
    switch (tabKey) {
      case "description":
        return (
          <DynamicMDX topic={topic} type="description" question={question} />
        );
      case "solutions":
        return (
          <DynamicMDX topic={topic} type="solutions" question={question} />
        );
      case "notes":
        return <div>Notes editor goes here.</div>;
      case "submissions":
        return <div>Submissions table goes here.</div>;
      default:
        return <div>No tab content available.</div>;
    }
  };

  return (
    <ResizablePanelGroup direction="horizontal" className="rounded-lg border">
      <ResizablePanel defaultSize={40} className="h-screen">
        <div className="m-4 h-full">
          <div className="flex h-10 items-center justify-between bg-zinc-900 sm:rounded-t-lg">
            <div className="flex">
              {/* Left menu */}
              <Button variant={"ghost"}>
                <PlusIcon className="h-5 w-5 text-zinc-300" />
              </Button>
            </div>

            <div className="flex overflow-auto">
              {/* Center menu */}
              {tabs.map(({ key, label, Icon }) => (
                <TabButton
                  key={key}
                  isActive={activeTab === key}
                  label={label}
                  icon={Icon}
                  onClick={() => setActiveTab(key)}
                />
              ))}
            </div>

            <div className="flex">
              {/* Right menu */}
              <Button variant={"ghost"}>
                <Bars3Icon className="h-5 w-5 text-zinc-300" />
              </Button>
            </div>
          </div>

          <div className="flex-1 overflow-auto rounded-b-lg bg-primary-foreground">
            {getContentForTab(activeTab)}
          </div>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={60} className="h-screen w-full">
        <div className="m-4">
          <CodePlayground
            files={currentConfig.files}
            customSetup={currentConfig.customSetup}
            template={currentConfig.template}
          />
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
