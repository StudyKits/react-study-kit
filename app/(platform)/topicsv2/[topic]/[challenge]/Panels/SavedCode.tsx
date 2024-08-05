import { useEffect, useState } from "react";

import { SignInButton } from "@clerk/nextjs";
import { PaperAirplaneIcon } from "@heroicons/react/20/solid";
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

  const [selectedSubmission, setSelectedSubmission] =
    useState<Doc<"submissions">>();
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
  const [selectedSubmissionConfig, setSelectedSubmissionConfig] =
    useState<ChallengeConfiguration | null>(null);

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
          `../../../../../../content/challenges/${topic}/${challenge}/starterCode`
        );
        const defaultConfig = configModule.default;

        setDefaultConfig(defaultConfig);

        // check local storage for previously saved code
        if (autosavedCode) {
          setSelectedSubmissionConfig({
            ...defaultConfig,
            files: autosavedCode,
          });
          // toast(`Auto saved code loaded into Code Playground`);
        }
      } catch (error) {
        console.error("Failed to fetch challenge configuration:", error);
      }
    }

    fetchChallengeConfig();
  }, [challenge, topic]);

  const handleSendToCodePlayground = (submission: Doc<"submissions">) => {
    if (defaultConfig) {
      setSelectedSubmissionConfig({
        ...defaultConfig,
        files: submission.files,
      });
    }
    setRefresh(true);
    toast(`Submission: '${submission.title}' loaded into Code Playground`);
  };

  return (
    <Card className="flex size-full items-center justify-center rounded-lg">
      {isAuthenticated ? (
        <Card className="size-full">
          <CardHeader>
            <CardDescription>
              {userSubmissions.length > 0
                ? "A list of your saved code"
                : "No saved code found"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {userSubmissions
              ?.filter((submission) => submission.challengeName === challenge)
              .map((submission) => {
                const date = formattedSubmissionDateTime(
                  new Date(submission._creationTime),
                );

                return (
                  <Card
                    key={submission._id}
                    className="flex cursor-pointer items-center justify-between p-2"
                    onClick={() => setSelectedSubmission(submission)}
                  >
                    <div className="flex flex-col gap-1">
                      <div className="text-md">{submission.title}</div>
                      <div className="text-xs text-muted-foreground">
                        {date}
                      </div>
                    </div>
                    <div>
                      <Button
                        variant={"ghost"}
                        onClick={() =>
                          defaultConfig &&
                          handleSendToCodePlayground(submission)
                        }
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
                        <Hint description={"Delete Submission"} sideOffset={15}>
                          <TrashIcon className="text-red-500" width={20} />
                        </Hint>
                      </Button>
                    </div>
                  </Card>
                );
              })}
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
