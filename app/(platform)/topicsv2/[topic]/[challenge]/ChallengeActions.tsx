import { Dispatch, SetStateAction, useEffect, useState } from "react";

import {
  useSandpack,
  useSandpackNavigation,
} from "@codesandbox/sandpack-react";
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

interface ChallengeActionsProps {
  setIsSaveProgressDialogOpen: Dispatch<SetStateAction<boolean>>;
}

export default function ChallengeActions({
  setIsSaveProgressDialogOpen,
}: ChallengeActionsProps) {
  const { topic: challengeTopic, challenge: challengeHandle } = useParams<{
    topic: TopicHandle;
    challenge: string;
  }>();
  const [reloading, setReloading] = useState(false);

  const { sandpack, listen } = useSandpack();
  const { files, resetAllFiles } = sandpack;
  const { refresh } = useSandpackNavigation();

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

  const handleReset = () => {
    setReloading(true);
    resetAllFiles();
    refresh();
    toast.success(`Code playground reset to default`);
  };

  const [, setValue] = useLocalStorage<SandpackBundlerFiles>(
    `${challengeTopic}:${challengeHandle}`,
    {},
  );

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
    <div className="hidden gap-4 sm:flex">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant={"secondary"}
            size={"xs"}
            onClick={handleReset}
            disabled={sandpack?.status === "idle"}
          >
            <Undo2 className="mr-2 h-4 w-4" /> Reset
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>*Resets all challenge files</p>
        </TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant={"secondary"}
            size={"xs"}
            disabled={!isAuthenticated}
            onClick={handleMarkAsCompletedClick}
          >
            <BookCheck className="mr-2 h-4 w-4" />{" "}
            {isCompleted ? "Mark as Incomplete" : "Mark as Completed"}
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>*Ability to mark as complete or incomplete</p>
        </TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant={"secondary"}
            size={"xs"}
            onClick={() => setIsSaveProgressDialogOpen(true)}
            disabled={!isAuthenticated}
          >
            <Save className="mr-2 h-4 w-4" /> Save to cloud
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>*Local saving is automatic</p>
          <p>**Must be logged in to save</p>
        </TooltipContent>
      </Tooltip>
    </div>
  );
}
