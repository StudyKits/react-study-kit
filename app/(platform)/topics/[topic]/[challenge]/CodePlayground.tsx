"use client";

import { Dispatch, SetStateAction, useEffect, useState } from "react";

import {
  SandpackCodeEditor,
  SandpackConsole,
  SandpackLayout,
  SandpackPreview,
  SandpackProvider,
  SandpackTests,
  useSandpack,
  useSandpackNavigation,
} from "@codesandbox/sandpack-react";
import { ArrowPathIcon, BackspaceIcon } from "@heroicons/react/24/outline";
import { useMutation, useQuery } from "convex/react";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { useLocalStorage } from "usehooks-ts";

import { Hint } from "@/components/Hint";
import { SaveProgressDialog } from "@/components/SaveProgressDialog";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { api } from "@/convex/_generated/api";
import {
  FileConfiguration,
  SandpackBundlerFiles,
  TopicHandle,
  template,
} from "@/lib/types";
import { cn } from "@/lib/utils";

export type mode = "preview" | "console" | "tests" | "save";

interface TitleBarProps {
  title?: string;
  resetToDefaultConfig: () => void;
}

function TitleBar({
  title = "Code Playground",
  resetToDefaultConfig,
}: TitleBarProps) {
  const { sandpack } = useSandpack();
  const { resetAllFiles } = sandpack;

  const handleResetToDefault = () => {
    resetToDefaultConfig();
    resetAllFiles();
    toast.success(`Code playground reset to default`);
  };

  return (
    <div className="flex h-10 items-center justify-between bg-zinc-900 px-3 sm:rounded-t-lg">
      <span className="text-sm font-bold text-white">{title}</span>
      <span className="align-center flex">
        <Button variant="ghost" onClick={handleResetToDefault}>
          <Hint description={"Reset to default"} sideOffset={15}>
            <BackspaceIcon className="h-5 w-5 text-zinc-300" />
          </Hint>
        </Button>
      </span>
    </div>
  );
}

interface ConsoleProps {
  mode: mode;
  setMode: Dispatch<SetStateAction<mode>>;
  template: template;
}

function Actions({ mode, setMode, template }: ConsoleProps) {
  const [isSaveProgressDialogOpen, setIsSaveProgressDialogOpen] =
    useState(false);
  const [reloading, setReloading] = useState(false);
  const { sandpack, listen } = useSandpack();
  const { files } = sandpack;
  const { refresh } = useSandpackNavigation();
  const { topic: challengeTopic, challenge: challengeHandle } = useParams<{
    topic: TopicHandle;
    challenge: string;
  }>();
  const [, setValue] = useLocalStorage<SandpackBundlerFiles>(
    `${challengeTopic}:${challengeHandle}`,
    {},
  );
  const markAsCompleted = useMutation(api.users.addCompletedChallenge);
  const markAsIncomplete = useMutation(api.users.removeCompletedChallenge);
  const user = useQuery(api.users.current);

  const isCompleted =
    user?.completedChallenges?.[`${challengeTopic}/${challengeHandle}`];

  const handleMarkAsCompletedClick = async () => {
    if (!challengeHandle || !challengeTopic) {
      return;
    }

    if (isCompleted) {
      await markAsIncomplete({ challengeHandle, challengeTopic });
      return;
    }

    await markAsCompleted({
      challengeHandle,
      challengeTopic,
    });
  };

  // Update local storage with latest files
  useEffect(() => {
    setValue(files);
  }, [files, setValue]);

  useEffect(() => {
    const stopListening = listen((msg: any) => {
      if (msg?.status === "idle") {
        setReloading(false);
      }
    });

    return () => {
      stopListening();
    };
  }, [listen]);

  return (
    <div className="flex items-center justify-between border border-zinc-700 bg-zinc-900 px-3 text-white">
      <div>
        {template !== "vanilla" && (
          <Button
            className={cn(
              "mr-6 py-3",
              mode === "preview" ? "bb-1 text-white" : null,
            )}
            onClick={() => setMode("preview")}
            variant={"link"}
          >
            Preview
          </Button>
        )}
        {template !== "static" && challengeTopic !== "css" && (
          <Button
            className={cn(
              "mr-6 py-3",
              mode === "console" ? "bb-1 text-white" : null,
            )}
            onClick={() => setMode("console")}
            variant={"link"}
          >
            Console
          </Button>
        )}
        {template !== "static" && (
          <Button
            className={cn(
              "mr-6 py-3",
              mode === "tests" ? "bb-1 text-white" : null,
            )}
            onClick={() => setMode("tests")}
            variant={"link"}
          >
            Tests
          </Button>
        )}
      </div>
      <div className="flex items-center px-3">
        <Button
          className="text-green-500"
          onClick={() => setIsSaveProgressDialogOpen(true)}
          variant={"ghost"}
        >
          Save to Cloud
        </Button>
        <Button
          className="text-green-500"
          onClick={handleMarkAsCompletedClick}
          variant={"ghost"}
        >
          {isCompleted ? "Mark as Incomplete" : "Mark as Completed"}
        </Button>
        <button
          onClick={() => {
            setReloading(true);
            refresh();
          }}
          disabled={sandpack?.status === "idle"}
        >
          <ArrowPathIcon
            className={cn(
              "h-5 w-5 text-zinc-400",
              reloading && "animate-spin",
              sandpack?.status === "idle" && "text-zinc-600",
            )}
          />
        </button>
      </div>
      <SaveProgressDialog
        open={isSaveProgressDialogOpen}
        onOpenChange={setIsSaveProgressDialogOpen}
        files={files}
        topic={challengeTopic}
        challengeName={challengeHandle}
      />
    </div>
  );
}

interface PreviewProps {
  mode: mode;
}

function Preview({ mode }: PreviewProps) {
  return (
    <>
      <div className="flex h-1/2 w-full flex-col rounded-b-lg pb-9">
        <div
          className={cn(
            mode === "preview" ? "block" : "hidden",
            "h-full w-full overflow-hidden rounded",
          )}
        >
          <SandpackPreview
            className="h-full w-full"
            showOpenInCodeSandbox={false}
            showRefreshButton={false}
            id="SandpackPreview"
          />
        </div>

        <div
          className={cn(
            mode === "console" ? "block" : "hidden",
            "h-full overflow-hidden rounded",
          )}
        >
          <SandpackConsole
            className="h-full w-full text-primary"
            standalone
            resetOnPreviewRestart
            showHeader={false}
            id="SandpackConsole"
          />
        </div>

        <div
          className={cn(
            mode === "tests" ? "block" : "hidden",
            "h-full overflow-hidden rounded",
          )}
        >
          <SandpackTests
            // hideTestsAndSupressLogs
            className="h-full w-full"
            verbose={true}
            watchMode={false}
            id="SandpackTests"
          />
        </div>
      </div>
    </>
  );
}

interface CodePlaygroundProps {
  files: { [filePath: string]: FileConfiguration };
  customSetup: {
    dependencies: { [libraryName: string]: string };
  };
  options: {};
  template: template;
  refresh: boolean;
  resetToDefaultConfig: () => void;
}

export default function CodePlayground({
  template,
  files,
  options,
  customSetup,
  refresh,
  resetToDefaultConfig,
}: CodePlaygroundProps) {
  const defaultView =
    template === "react" || template === "static" ? "preview" : "console";
  const [mode, setMode] = useState<mode>(defaultView);
  const [loading, setLoading] = useState(false);

  const previewProps = {
    mode,
    setMode,
    options,
    template,
  };

  // TODO - figure out how we can get rid of this and rely on when files are loaded to refresh
  useEffect(() => {
    if (refresh) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
      }, 2000);
    }
  }, [refresh]);

  return loading ? (
    <div className="flex h-screen flex-col items-center justify-center">
      <LoadingSpinner />
    </div>
  ) : (
    <SandpackProvider
      template={template}
      theme="auto"
      files={files}
      customSetup={customSetup}
      options={options}
      id="SandpackProvider"
    >
      <SandpackLayout
        id="SandpackLayout"
        className="flex h-screen flex-col bg-zinc-900"
      >
        <TitleBar resetToDefaultConfig={resetToDefaultConfig} />
        <SandpackCodeEditor
          showLineNumbers={true}
          showInlineErrors
          wrapContent
        />
        <Actions {...previewProps} />
        <Preview {...previewProps} />
      </SandpackLayout>
    </SandpackProvider>
  );
}
