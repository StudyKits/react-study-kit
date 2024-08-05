import { useState } from "react";

import { SignInButton } from "@clerk/nextjs";
import { PaperAirplaneIcon } from "@heroicons/react/24/outline";
import { useConvexAuth, useMutation, useQuery } from "convex/react";
import { Lock, TrashIcon } from "lucide-react";
import { useParams } from "next/navigation";
import { toast } from "sonner";

import { Hint } from "@/components/Hint";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { api } from "@/convex/_generated/api";
import { Doc } from "@/convex/_generated/dataModel";
import { ChallengeConfiguration, TopicHandle } from "@/lib/types";
import { formattedSubmissionDateTime } from "@/lib/utils";

interface SavedCodeProps {}

export default function SavedCode({}: SavedCodeProps) {
  const [refresh, setRefresh] = useState(false);
  const { isAuthenticated } = useConvexAuth();

  const userSubmissions =
    useQuery(api.submissions.get, isAuthenticated ? undefined : "skip") || [];
  const deleteSubmission = useMutation(api.submissions.deleteSubmission);

  const handleDeleteSubmission = (submission: Doc<"submissions">) => {
    deleteSubmission({ id: submission._id });
    toast.success(`${submission.title} deleted`);
  };

  const { topic, challenge } = useParams<{
    topic: TopicHandle;
    challenge: string;
  }>();
  const [defaultConfig, setDefaultConfig] =
    useState<ChallengeConfiguration | null>(null);

  const handleSendToCodePlayground = (submission: Doc<"submissions">) => {
    setRefresh(true);
    toast(`Submission: '${submission.title}' loaded into Code Playground`);
  };

  return (
    <Card className="flex size-full items-center justify-center rounded-lg">
      {isAuthenticated ? (
        <Card className="size-full">
          <CardHeader>
            <CardDescription>
              {userSubmissions.length < 1 && "No saved code found"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex size-full gap-4">
              <div className="flex-1">
                {userSubmissions
                  ?.filter(
                    (submission) => submission.challengeName === challenge,
                  )
                  .map((submission) => {
                    const date = formattedSubmissionDateTime(
                      new Date(submission._creationTime),
                    );

                    return (
                      <Card
                        key={submission._id}
                        className="flex items-center justify-between p-2"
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
                              defaultConfig &&
                              handleSendToCodePlayground(submission)
                            }
                            disabled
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
                              <TrashIcon className="text-red-500" width={20} />
                            </Hint>
                          </Button>
                        </div>
                      </Card>
                    );
                  })}
              </div>
              <div className="flex-1">View your saved code (Coming soon!)</div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="flex items-center gap-2">
          <Lock />
          Please
          <SignInButton>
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
  );
}
