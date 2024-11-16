import React, { useEffect, useState } from "react";

import { SandpackLayout, SandpackProvider } from "@codesandbox/sandpack-react";
import { sandpackDark } from "@codesandbox/sandpack-themes";
import { useParams } from "next/navigation";
import { toast } from "sonner";

import { ChallengeConfiguration, TopicHandle } from "@/lib/types";
import { isEmptyObject } from "@/lib/utils";

import Loading from "./Loading";

interface SandpackProviderWrapperProps {
  children: React.ReactNode;
}

const sandpackClassnameOverrides = {
  "sp-code-editor": "!bg-secondary !size-full",
  "sp-wrapper": "!size-full sm:!h-100vh",
  "sp-layout": "!bg-inherit !border-none !size-full",
  "sp-navigator": "!h-10",
  "sp-input": "!h-6 !rounded",
  "sp-preview": "!size-full",
};

const SandpackProviderWrapper = ({
  children,
}: SandpackProviderWrapperProps) => {
  const { topic, challenge } = useParams<{
    topic: TopicHandle;
    challenge: string;
  }>();
  const [defaultConfig, setDefaultConfig] =
    useState<ChallengeConfiguration | null>(null);
  const [selectedSubmissionConfig, setSelectedSubmissionConfig] =
    useState<ChallengeConfiguration | null>(null);

  useEffect(() => {
    async function fetchChallengeConfig() {
      try {
        const autosavedCodeData =
          localStorage.getItem(`${topic}:${challenge}`) ?? "";
        ``;

        // Check if empty so not to load empty config
        const checkAutoSavedCodeData =
          !isEmptyObject(autosavedCodeData) && autosavedCodeData;

        const autosavedCode = checkAutoSavedCodeData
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
    <SandpackProvider
      customSetup={config.customSetup}
      files={config.files}
      template={config.template}
      theme={sandpackDark}
      options={{
        autoReload: false,
        ...config.options,
        classes: {
          ...sandpackClassnameOverrides,
          ...config.options?.classes,
        },
      }}
      spellCheck
    >
      <SandpackLayout>{children}</SandpackLayout>
    </SandpackProvider>
  );
};

export default SandpackProviderWrapper;
