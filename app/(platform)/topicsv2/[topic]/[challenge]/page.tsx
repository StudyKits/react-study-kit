"use client";

import { useEffect, useState } from "react";

import { useParams } from "next/navigation";
import { toast } from "sonner";

import { ChallengeConfiguration, TopicHandle } from "@/lib/types";

import Footer from "./Footer";
import Header from "./Header";
import { LayoutProvider } from "./LayoutContext";
import Loading from "./Loading";
import { ResizablePlayground } from "./ResizablePlayground";
import SandpackProviderWrapper from "./SandpackProviderWrapper";
import { SaveProgressDialog } from "./SaveProgress";

export default function Playground() {
  const { topic, challenge } = useParams<{
    topic: TopicHandle;
    challenge: string;
  }>();
  const [defaultConfig, setDefaultConfig] =
    useState<ChallengeConfiguration | null>(null);
  const [selectedSubmissionConfig, setSelectedSubmissionConfig] =
    useState<ChallengeConfiguration | null>(null);
  const [isSaveProgressDialogOpen, setIsSaveProgressDialogOpen] =
    useState(false);

  useEffect(() => {
    async function fetchChallengeConfig() {
      try {
        const autosavedCodeData =
          localStorage.getItem(`${topic}:${challenge}`) ?? "";
        ``;

        const autosavedCode = autosavedCodeData
          ? JSON.parse(autosavedCodeData)
          : undefined;

        const configModule = await import(
          `../../../../../content/challenges/${topic}/${challenge}/starterCode`
        );
        const defaultConfig = configModule.default;

        setDefaultConfig(defaultConfig);

        // check local storage for previously saved code
        if (autosavedCode) {
          setSelectedSubmissionConfig({
            ...defaultConfig,
            files: autosavedCode,
          });
          toast(`Auto saved code loaded into Code Playground`);
        }
      } catch (error) {
        console.error("Failed to fetch challenge configuration:", error);
      }
    }

    fetchChallengeConfig();
  }, [challenge, topic]);

  const loading = !(defaultConfig && challenge && topic);
  if (loading) {
    return <Loading title="code playground" />;
  }

  // Logic for what gets loaded into Sandpack
  const config = selectedSubmissionConfig || defaultConfig;

  return (
    <>
      <LayoutProvider>
        <SandpackProviderWrapper config={config}>
          <div className="flex h-screen w-full flex-col gap-4 p-4">
            <Header />
            <ResizablePlayground />
            <Footer setIsSaveProgressDialogOpen={setIsSaveProgressDialogOpen} />
            <SaveProgressDialog
              open={isSaveProgressDialogOpen}
              onOpenChange={setIsSaveProgressDialogOpen}
              files={config.files}
            />
          </div>
        </SandpackProviderWrapper>
      </LayoutProvider>
    </>
  );
}
