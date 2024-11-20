import { useState } from "react";

import { useSandpack } from "@codesandbox/sandpack-react";
import { useConvexAuth, useMutation, useQuery } from "convex/react";
import { CheckCircle2, Save, Undo2, XCircle } from "lucide-react";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { useLocalStorage } from "usehooks-ts";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { challengesList } from "@/content/challenges/challengesList";
import { api } from "@/convex/_generated/api";
import { SandpackBundlerFiles, TopicHandle } from "@/lib/types";
import { sideCannons } from "@/lib/utils";

import { SaveProgressDialog } from "./SaveProgress";

interface ChallengeActionsProps {}

export default function ChallengeActions({}: ChallengeActionsProps) {
  const { topic: challengeTopic, challengeHandle } = useParams<{
    topic: TopicHandle;
    challengeHandle: string;
  }>();
  const [, setValue] = useLocalStorage<SandpackBundlerFiles>(
    `${challengeTopic}:${challengeHandle}`,
    {},
  );
  const [isSaveProgressDialogOpen, setIsSaveProgressDialogOpen] =
    useState(false);

  const { sandpack } = useSandpack();

  const { isAuthenticated } = useConvexAuth();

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
      toast.error("Challenge marked as incomplete");
      return;
    }

    await markAsCompleted({
      challengeHandle,
      challengeTopic,
    });
    sideCannons();
    toast.success("Challenge marked as complete");
  };

  const handleReset = async () => {
    const challengeData = challengesList.find(
      (c) => c.handle === challengeHandle,
    );

    if (!challengeData?.fileName) {
      throw new Error(
        `Challenge ${challengeHandle} not found or missing fileName`,
      );
    }

    const challengeModule = await import(
      `../../../../../content/challenges/${challengeData.fileName}`
    );
    const defaultConfig = challengeModule.challengeConfiguration;

    sandpack.updateFile(defaultConfig.files);
    setValue({}); // Reset local storage as well
    toast.success(`Code playground reset`);
  };

  return (
    <div className="hidden gap-4 sm:flex">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant={"outline"}
            size={"xs"}
            onClick={handleReset}
            disabled={sandpack?.status === "idle"}
            className="hover:bg-destructive/10"
          >
            <Undo2 className="mr-2 h-4 w-4" /> Reset
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Reset all challenge files to their initial state</p>
        </TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant={"outline"}
            size={"xs"}
            disabled={!isAuthenticated}
            onClick={handleMarkAsCompletedClick}
            className={
              isCompleted ? "hover:bg-destructive/10" : "hover:bg-green-500/10"
            }
          >
            {isCompleted ? (
              <XCircle className="mr-2 h-4 w-4 text-red-500" />
            ) : (
              <CheckCircle2 className="mr-2 h-4 w-4 text-green-500" />
            )}
            {isCompleted ? "Mark as Incomplete" : "Mark as Complete"}
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>
            {isCompleted
              ? "Mark this challenge as incomplete"
              : "Mark this challenge as complete"}
          </p>
          {!isAuthenticated && (
            <p className="text-sm text-yellow-500">*Must be logged in</p>
          )}
        </TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant={"outline"}
            size={"xs"}
            onClick={() => setIsSaveProgressDialogOpen(true)}
            disabled={!isAuthenticated}
            className="hover:bg-blue-500/10"
          >
            <Save className="mr-2 h-4 w-4" /> Save to cloud
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Save your current progress to the cloud</p>
          <p className="text-xs text-muted-foreground">
            Local changes are saved automatically
          </p>
          {!isAuthenticated && (
            <p className="text-sm text-yellow-500">*Must be logged in</p>
          )}
        </TooltipContent>
      </Tooltip>
      <SaveProgressDialog
        open={isSaveProgressDialogOpen}
        onOpenChange={setIsSaveProgressDialogOpen}
        files={sandpack.files}
      />
    </div>
  );
}
