"use client";

import { useEffect, useState } from "react";

import { useParams } from "next/navigation";

import { LoadingSpinner } from "@/components/ui/loading-spinner";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { QuestionConfiguration } from "@/lib/types";

import CodePlayground from "./CodePlayground";

export default function QuestionPage() {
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
      <ResizablePanel defaultSize={25}>
        <Tabs defaultValue="question" className="p-2">
          <TabsList>
            <TabsTrigger value="question">Question</TabsTrigger>
            <TabsTrigger value="solution">Solution</TabsTrigger>
            <TabsTrigger value="notes">Notes</TabsTrigger>
            <TabsTrigger value="submissions">Submissions</TabsTrigger>
          </TabsList>
          <TabsContent value="question">{question} Description</TabsContent>
          <TabsContent value="solution">Solution to the question</TabsContent>
          <TabsContent value="notes">Your Notes</TabsContent>
          <TabsContent value="submissions">Code Submissions</TabsContent>
        </Tabs>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={75}>
        <CodePlayground
          files={currentConfig.files}
          customSetup={currentConfig.customSetup}
          template={currentConfig.template}
        />
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
