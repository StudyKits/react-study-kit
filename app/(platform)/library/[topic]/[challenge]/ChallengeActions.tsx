import { useState } from "react";

import { useSandpack } from "@codesandbox/sandpack-react";
import { useConvexAuth, useMutation, useQuery } from "convex/react";
import { BookCheck, Save, Undo2 } from "lucide-react";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { useLocalStorage } from "usehooks-ts";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { api } from "@/convex/_generated/api";
import { SandpackBundlerFiles, TopicHandle } from "@/lib/types";

import { SaveProgressDialog } from "./SaveProgress";

interface ChallengeActionsProps {}

export default function ChallengeActions({}: ChallengeActionsProps) {
  const { topic: challengeTopic, challenge: challengeHandle } = useParams<{
    topic: TopicHandle;
    challenge: string;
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
      toast.success("Challenge marked as incomplete");
      return;
    }

    await markAsCompleted({
      challengeHandle,
      challengeTopic,
    });
    toast.success("Challenge marked as complete");
  };

  const handleReset = async () => {
    const configModule = await import(
      `../../../../../content/challenges/${challengeTopic}/${challengeHandle}/starterCode`
    );
    const defaultConfig = configModule.default;

    sandpack.updateFile(defaultConfig.files);
    toast.success(`Code playground reset to default`);
  };

  return (
    <div className="hidden gap-4 sm:flex">
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="cursor-help">
            <Button
              variant={"outline"}
              size={"xs"}
              onClick={handleReset}
              disabled={sandpack?.status === "idle"}
            >
              <Undo2 className="mr-2 h-4 w-4" /> Reset
            </Button>
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <p>*Resets all challenge files</p>
        </TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="cursor-help">
            <Button
              variant={"outline"}
              size={"xs"}
              disabled={!isAuthenticated}
              onClick={handleMarkAsCompletedClick}
            >
              <BookCheck className="mr-2 h-4 w-4" />{" "}
              {isCompleted ? "Mark as Incomplete" : "Mark as Completed"}
            </Button>
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <p>Ability to mark as complete or incomplete</p>
          {!isAuthenticated && <p>**Must be logged in to mark complete</p>}
        </TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="cursor-help">
            <Button
              variant={"outline"}
              size={"xs"}
              onClick={() => setIsSaveProgressDialogOpen(true)}
              disabled={!isAuthenticated}
            >
              <Save className="mr-2 h-4 w-4" /> Save to cloud
            </Button>
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <p>Save to the cloud - local saving is automatic</p>
          {!isAuthenticated && <p>*Must be logged in to save</p>}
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
