import { useState } from "react";

import { SignInButton } from "@clerk/nextjs";
import {
  SandpackCodeViewer,
  SandpackLayout,
  type SandpackPredefinedTemplate,
  SandpackPreview,
  SandpackProvider,
  useSandpack,
} from "@codesandbox/sandpack-react";
import { PaperAirplaneIcon } from "@heroicons/react/24/outline";
import { useConvexAuth, useMutation, useQuery } from "convex/react";
import { Lock, TrashIcon } from "lucide-react";
import { useParams } from "next/navigation";
import { toast } from "sonner";

import { Hint } from "@/components/Hint";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { api } from "@/convex/_generated/api";
import { Doc } from "@/convex/_generated/dataModel";
import { TopicHandle } from "@/lib/types";
import { formattedSubmissionDateTime } from "@/lib/utils";

const sandpackClassnameOverrides = {
  "sp-code-editor": "!bg-secondary !size-full",
  "sp-wrapper": "!size-full sm:!h-100vh",
  "sp-layout": "!bg-inherit !border-none !size-full",
  "sp-navigator": "!h-10",
  "sp-input": "!h-6 !rounded",
  "sp-preview": "!size-full",
};

interface SavedCodeProps {}

export default function SavedCode({}: SavedCodeProps) {
  const { topic, challengeHandle } = useParams<{
    topic: TopicHandle;
    challengeHandle: string;
  }>();
  const { isAuthenticated } = useConvexAuth();
  const { sandpack } = useSandpack();
  const { updateFile } = sandpack;
  const [selectedSubmission, setSelectedSubmission] =
    useState<Doc<"submissions"> | null>(null);

  const userSubmissions =
    useQuery(api.submissions.get, isAuthenticated ? undefined : "skip") || [];
  const deleteSubmission = useMutation(api.submissions.deleteSubmission);

  const handleDeleteSubmission = (submission: Doc<"submissions">) => {
    deleteSubmission({ id: submission._id });
    toast.success(`${submission.title} deleted`);
  };

  const handleSendToCodePlayground = (submission: Doc<"submissions">) => {
    updateFile(submission.files);
    toast.success(`'${submission.title}' loaded into Code Playground`);
  };

  return (
    <>
      <Card className="flex size-full items-center justify-center rounded-none border-none bg-card">
        {isAuthenticated ? (
          <div className="flex size-full gap-4">
            {userSubmissions.length > 0 ? (
              <div className="size-full">
                <div className="flex-1 overflow-auto">
                  {userSubmissions
                    ?.filter(
                      (submission) =>
                        submission.challengeName === challengeHandle,
                    )
                    .map((submission) => {
                      const date = formattedSubmissionDateTime(
                        new Date(submission._creationTime),
                      );

                      return (
                        <Card
                          key={submission._id}
                          className="mb-4 flex cursor-pointer items-center justify-between p-2 hover:bg-accent/50"
                          onClick={() => setSelectedSubmission(submission)}
                        >
                          <div className="flex flex-col gap-1">
                            <div className="text-md">{submission.title}</div>
                            <div className="text-xs text-muted-foreground">
                              {date}
                            </div>
                          </div>
                          <div className="flex items-center justify-end">
                            <Button
                              variant={"ghost"}
                              onClick={() =>
                                handleSendToCodePlayground(submission)
                              }
                              className="hover:text-primary"
                            >
                              <Hint
                                description={"Send to Code Playground"}
                                sideOffset={15}
                              >
                                <PaperAirplaneIcon className="" width={20} />
                              </Hint>
                            </Button>
                            <Button
                              variant={"ghost"}
                              onClick={() => handleDeleteSubmission(submission)}
                            >
                              <Hint
                                description={"Delete Submission"}
                                sideOffset={15}
                              >
                                <TrashIcon
                                  className="text-red-500"
                                  width={20}
                                />
                              </Hint>
                            </Button>
                          </div>
                        </Card>
                      );
                    })}
                </div>
                <div className="flex flex-1 items-center justify-center">
                  View your saved code
                </div>
              </div>
            ) : (
              <div className="flex flex-1 items-center justify-center text-lg">
                No saved code found
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Lock />
            Please
            <SignInButton mode="modal">
              <Button
                variant={"ghost"}
                className="p-0 text-sm font-bold text-primary"
              >
                log in
              </Button>
            </SignInButton>
            to view your saved code
          </div>
        )}
      </Card>

      <Dialog
        open={!!selectedSubmission}
        onOpenChange={() => setSelectedSubmission(null)}
      >
        <DialogContent className="max-w-6xl">
          <DialogHeader>
            <DialogTitle>
              Viewing your saved code: {selectedSubmission?.title}
            </DialogTitle>
          </DialogHeader>

          <div className="flex items-center space-x-2">
            <SandpackProvider
              files={selectedSubmission?.files || {}}
              template={
                (selectedSubmission?.template as SandpackPredefinedTemplate) ||
                "vanilla"
              }
              theme="dark"
              options={{
                autoReload: false,
                classes: {
                  ...sandpackClassnameOverrides,
                },
              }}
            >
              <SandpackLayout>
                <SandpackCodeViewer showLineNumbers showTabs />
                <SandpackPreview showOpenInCodeSandbox={false} />
              </SandpackLayout>
            </SandpackProvider>
          </div>
          <DialogFooter className="sm:justify-start">
            <DialogClose asChild>
              <Button type="button" variant="secondary">
                Close
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
