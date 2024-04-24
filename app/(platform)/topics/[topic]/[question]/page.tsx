"use client";

import { useEffect, useState } from "react";

import {
  Bars3Icon,
  InboxStackIcon,
  LightBulbIcon,
  NewspaperIcon,
  PencilIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";
import { useConvex, useConvexAuth, useMutation, useQuery } from "convex/react";
import { useParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { api } from "@/convex/_generated/api";
import { QuestionConfiguration, topic } from "@/lib/types";

import CodePlayground from "./CodePlayground";
import DynamicMDX from "./DynamicMDX";

const tabs = [
  { key: "description", label: "Description", Icon: NewspaperIcon },
  { key: "notes", label: "Notes", Icon: PencilIcon },
  { key: "solutions", label: "Solutions", Icon: LightBulbIcon },
  { key: "submissions", label: "Submissions", Icon: InboxStackIcon },
];

interface TabButtonProps {
  isActive: boolean;
  label: string;
  icon: React.ElementType;
  onClick: () => void;
}

// TBD - if we use this min more places, extract to separate component if not, can remove wrapper
const TabButton = ({
  isActive,
  label,
  icon: Icon,
  onClick,
}: TabButtonProps) => (
  <Button
    className={isActive ? "font-bold text-white" : "text-zinc-300"}
    variant="ghost"
    onClick={onClick}
  >
    <Icon className="m-2 h-4 w-4" />
    {label}
  </Button>
);

export default function QuestionPage() {
  const { isAuthenticated } = useConvexAuth();
  const convex = useConvex();

  // Submissions
  const userSubmissions =
    useQuery(api.submissions.get, isAuthenticated ? undefined : "skip") || [];

  const [activeTab, setActiveTab] = useState("submissions");

  const { topic, question } = useParams<{ topic: topic; question: string }>();
  const [currentConfig, setCurrentConfig] =
    useState<QuestionConfiguration | null>(null);

  useEffect(() => {
    async function fetchQuestionConfig() {
      try {
        const configModule = await import(
          `../../../../../lib/questions/${topic}/${question}`
        );
        setCurrentConfig(configModule.default);
      } catch (error) {
        console.error("Failed to fetch question configuration:", error);
      }
    }

    fetchQuestionConfig();
  }, [topic, question]);

  // Notes
  const createNote = useMutation(api.notes.createNote);
  const getNotes = useQuery(
    api.notes.get,
    isAuthenticated ? undefined : "skip",
  );
  const updateNote = useMutation(api.notes.updateNote);
  const [userNote, setUserNote] = useState("");

  useEffect(() => {
    if (getNotes && getNotes.length > 0) {
      setUserNote(getNotes[0].text);
    }
  }, [getNotes]);

  const handleCreateorUpdateNote = () => {
    if (getNotes && getNotes.length > 0) {
      updateNote({ id: getNotes[0]._id, text: userNote });
    } else {
      createNote({ text: userNote, questionName: question });
    }
  };

  if (!currentConfig) {
    return (
      <div className="flex h-screen items-center justify-center">
        <LoadingSpinner size={50} />
      </div>
    );
  }

  const getContentForTab = (tabKey: string) => {
    switch (tabKey) {
      case "description":
        return (
          <DynamicMDX topic={topic} type="description" question={question} />
        );
      case "solutions":
        return (
          <DynamicMDX topic={topic} type="solutions" question={question} />
        );
      case "notes":
        return (
          <Card className="w-full">
            <CardHeader>
              <div className="space-y-1.5">
                <p className="text-sm leading-5 text-gray-500 dark:text-gray-400">
                  Add your notes and thoughts about this problem. Your notes are
                  private and are not shared with others.
                </p>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                className="min-h-[300px]"
                value={userNote}
                onChange={(e) => setUserNote(e.target.value)}
              />
              <div className="flex w-full justify-end">
                <Button onClick={handleCreateorUpdateNote}>Save</Button>
              </div>
            </CardContent>
          </Card>
        );
      case "submissions":
        return (
          <div>
            <Table>
              <TableCaption>A list of your recent submissions.</TableCaption>
              <TableHeader>
                <TableRow>
                  {/* <TableHead>Submission Name and Date</TableHead> */}
                  {/* <TableHead>Test Status</TableHead> */}
                </TableRow>
              </TableHeader>
              <TableBody>
                {userSubmissions?.map((submission) => {
                  const date = new Date(submission._creationTime);
                  const formattedSubmissionDateTime = date.toLocaleString(
                    "en-US",
                    {
                      weekday: "long", // "Monday" to "Sunday"
                      year: "numeric", // "2023"
                      month: "long", // "January" to "December"
                      day: "numeric", // 1 to 31
                      hour: "numeric", // 12-hour format, could use '2-digit'
                      minute: "2-digit", // 00 to 59, always 2 digits
                      hour12: true, // Use 12-hour time format with AM/PM
                    },
                  );

                  return (
                    <TableRow key={submission._id}>
                      <TableCell>
                        <div className="font-medium">{submission.title}</div>
                        <div className="hidden text-sm text-muted-foreground md:inline">
                          {formattedSubmissionDateTime}
                        </div>
                      </TableCell>
                      {/* <TableCell>
                        {submission.testStatus ? (
                          <CheckIcon className="h-7 w-7 text-green-500" />
                        ) : (
                          <XMarkIcon className="h-7 w-7 text-red-500" />
                        )}
                      </TableCell> */}
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        );
      default:
        return <div>No tab content available.</div>;
    }
  };

  return (
    <ResizablePanelGroup direction="horizontal" className="rounded-lg border">
      <ResizablePanel defaultSize={40} className="m-4">
        <div className="h-full">
          <div className="flex h-10 items-center justify-between bg-zinc-900 sm:rounded-t-lg">
            <div className="flex">
              {/* Left menu */}
              <Button variant={"ghost"}>
                <PlusIcon className="h-5 w-5 text-zinc-300" />
              </Button>
            </div>

            <div className="flex overflow-auto">
              {/* Center menu */}
              {tabs.map(({ key, label, Icon }) => (
                <TabButton
                  key={key}
                  isActive={activeTab === key}
                  label={label}
                  icon={Icon}
                  onClick={() => setActiveTab(key)}
                />
              ))}
            </div>

            <div className="flex">
              {/* Right menu */}
              <Button variant={"ghost"}>
                <Bars3Icon className="h-5 w-5 text-zinc-300" />
              </Button>
            </div>
          </div>

          <div className="h-full flex-1 overflow-auto rounded-b-lg bg-primary-foreground">
            {getContentForTab(activeTab)}
          </div>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={60} className="h-screen w-full">
        <div className="m-4">
          <CodePlayground
            files={currentConfig.files}
            customSetup={currentConfig.customSetup}
            template={currentConfig.template}
          />
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
