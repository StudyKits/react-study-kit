import { useState } from "react";

import { useClerk } from "@clerk/clerk-react";
import { useSandpack } from "@codesandbox/sandpack-react";
import { useConvexAuth, useMutation, useQuery } from "convex/react";
import { CheckCircle2, Save, Undo2, XCircle } from "lucide-react";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { useLocalStorage } from "usehooks-ts";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { challengesList } from "@/content/challenges/challengesList";
import { api } from "@/convex/_generated/api";
import { SandpackBundlerFiles } from "@/lib/types";
import { sideCannons } from "@/lib/utils";

import { SaveProgressDialog } from "./SaveProgress";

interface ChallengeActionsProps {}

export default function ChallengeActions({}: ChallengeActionsProps) {
  const { challengeHandle } = useParams<{
    challengeHandle: string;
  }>();
  const [, setValue] = useLocalStorage<SandpackBundlerFiles>(
    `${challengeHandle}`,
    {},
  );
  const [isSaveProgressDialogOpen, setIsSaveProgressDialogOpen] =
    useState(false);
  const [showAuthDialog, setShowAuthDialog] = useState(false);

  const { sandpack } = useSandpack();

  const { isAuthenticated } = useConvexAuth();
  const { openSignIn } = useClerk();

  const markAsCompleted = useMutation(api.users.addCompletedChallenge);
  const markAsIncomplete = useMutation(api.users.removeCompletedChallenge);
  const user = useQuery(api.users.current);

  const isCompleted = user?.completedChallenges?.[`${challengeHandle}`];

  const handleMarkAsCompletedClick = async () => {
    if (!challengeHandle) {
      return;
    }

    if (isCompleted) {
      await markAsIncomplete({ challengeHandle });
      toast.error("Challenge marked as incomplete");
      return;
    }

    await markAsCompleted({
      challengeHandle,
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
      `@/content/challenges/${challengeData.fileName}`
    );
    const defaultConfig = challengeModule.challengeConfiguration;

    sandpack.updateFile(defaultConfig.files);
    setValue({}); // Reset local storage as well
    toast.success(`Code playground reset`);
  };

  const handleUnauthenticatedAction = () => {
    setShowAuthDialog(true);
  };

  return (
    <>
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

        <Button
          variant={"outline"}
          size={"xs"}
          onClick={
            isAuthenticated
              ? () => setIsSaveProgressDialogOpen(true)
              : handleUnauthenticatedAction
          }
          className="hover:bg-blue-500/10"
        >
          <Save className="mr-2 h-4 w-4" /> Save to cloud
        </Button>

        <Button
          variant={"outline"}
          size={"xs"}
          onClick={
            isAuthenticated
              ? handleMarkAsCompletedClick
              : handleUnauthenticatedAction
          }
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
      </div>

      <SaveProgressDialog
        open={isSaveProgressDialogOpen}
        onOpenChange={setIsSaveProgressDialogOpen}
        files={sandpack.files}
      />

      <Dialog open={showAuthDialog} onOpenChange={setShowAuthDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Sign in required</DialogTitle>
            <DialogDescription>
              Please sign in to:
              <ul className="mt-2 list-disc pl-6">
                <li>Track your progress</li>
                <li>Save your solutions</li>
                <li>Mark challenges as complete</li>
              </ul>
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2">
            <Button
              variant="default"
              onClick={() => {
                setShowAuthDialog(false);
                openSignIn();
              }}
            >
              Sign in
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
