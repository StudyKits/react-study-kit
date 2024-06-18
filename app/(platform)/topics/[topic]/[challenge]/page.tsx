"use client";

import { useCallback, useEffect, useState } from "react";

import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import {
  Bars3Icon,
  ClipboardDocumentListIcon,
  InboxStackIcon,
  LightBulbIcon,
  NewspaperIcon,
  PaperAirplaneIcon,
  PencilIcon,
  PencilSquareIcon,
  PlusIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { useConvex, useConvexAuth, useMutation, useQuery } from "convex/react";
import { useParams } from "next/navigation";

import { Hint } from "@/components/Hint";
import RichTextEditor from "@/components/RichTextEditor";
import { Button } from "@/components/ui/button";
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
import { toast } from "@/components/ui/use-toast";
import Whiteboard from "@/components/Whiteboard";
import { api } from "@/convex/_generated/api";
import { Doc } from "@/convex/_generated/dataModel";
import { ChallengeConfiguration, TopicHandle } from "@/lib/types";
import {
  copyCodeToClipboard,
  debounce,
  formattedSubmissionDateTime,
} from "@/lib/utils";

import CodePlayground from "./CodePlayground";
import DynamicMDX from "./DynamicMDX";

const tabs = [
  { key: "description", label: "Description", Icon: NewspaperIcon },
  { key: "notes", label: "Notes", Icon: PencilIcon },
  { key: "whiteboard", label: "Whiteboard", Icon: PencilSquareIcon },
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

export default function ChallengesPage() {
  const { isAuthenticated } = useConvexAuth();
  const convex = useConvex();

  // Submissions
  const [selectedSubmission, setSelectedSubmission] =
    useState<Doc<"submissions">>();
  const userSubmissions =
    useQuery(api.submissions.get, isAuthenticated ? undefined : "skip") || [];
  const deleteSubmission = useMutation(api.submissions.deleteSubmission);

  const handleDeleteSubmission = (submission: Doc<"submissions">) => {
    deleteSubmission({ id: submission._id });
    toast({ title: `Submission: '${submission.title}' deleted` });
  };

  const handleCopyCode = (submission: Doc<"submissions">) => {
    copyCodeToClipboard(submission.code);
    toast({
      title: `Submission: '${submission.title}' code copied to clipboard`,
    });
  };

  const [activeTab, setActiveTab] = useState("description");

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
          `../../../../../content/challenges/${topic}/${challenge}/starterCode`
        );
        const defaultConfig = configModule.default;

        setDefaultConfig(defaultConfig);

        // check local storage for previously loaded code (if different than default)
        if (
          autosavedCode &&
          autosavedCode !== defaultConfig.files["/App.js"].code
        ) {
          setSelectedSubmissionConfig({
            ...defaultConfig,
            files: {
              ...defaultConfig.files,
              "/App.js": {
                ...defaultConfig.files["/App.js"],
                code: autosavedCode,
              },
            },
          });
          toast({
            title: `Auto saved code loaded into Code Playground`,
          });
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
        files: {
          ...defaultConfig.files,
          "/App.js": {
            ...defaultConfig.files["/App.js"],
            code: submission.code,
          },
        },
      });
    }
    toast({
      title: `Submission: '${submission.title}' loaded into Code Playground`,
    });
  };

  const handleResetToDefaultConfig = () => {
    setSelectedSubmissionConfig(null);
  };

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
  }, [getNotes, createNote]);

  const handleCreateorUpdateNote = (value: string) => {
    if (getNotes && getNotes.length > 0) {
      updateNote({ id: getNotes[0]._id, text: value });
    } else {
      createNote({ text: value, challengeName: challenge });
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedHandleCreateorUpdateNote = useCallback(
    debounce(handleCreateorUpdateNote, 3000),
    [handleCreateorUpdateNote],
  );

  if (!defaultConfig) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-y-2">
        <LoadingSpinner size={50} /> <div>Loading code playground</div>
      </div>
    );
  }

  const getContentForTab = (tabKey: string) => {
    switch (tabKey) {
      case "description":
        return (
          <DynamicMDX topic={topic} type="description" challenge={challenge} />
        );
      case "solutions":
        return (
          <DynamicMDX topic={topic} type="solutions" challenge={challenge} />
        );
      case "notes":
        return (
          <RichTextEditor
            content={userNote}
            onChange={debouncedHandleCreateorUpdateNote}
          />
        );
      case "whiteboard":
        return (
          <div className="h-[calc(100vh-56px)] bg-red-500">
            <Whiteboard />
          </div>
        );
      case "submissions":
        return (
          <div className="flex flex-col">
            <div className="m-4">
              <h1 className="mb-2">
                {selectedSubmission
                  ? `Viewing - ${selectedSubmission.title}`
                  : "View Your Submission Code:"}
              </h1>
              <SandpackProvider
                theme="auto"
                id="SubmissionCodeViewProvider"
                template={defaultConfig.template}
                files={{
                  "/App.js": selectedSubmission
                    ? selectedSubmission?.code
                    : "Click submission to view code here",
                }}
              >
                <SandpackLayout id="SubmissionCodeViewLayout" className="flex">
                  <SandpackCodeEditor readOnly showReadOnly />
                </SandpackLayout>
              </SandpackProvider>
            </div>
            <div className="max-h-[calc(100vh-450px)] overflow-auto">
              <Table className="h-full">
                <TableCaption>
                  A list of your recent submissions. Click to view code.
                </TableCaption>
                <TableHeader>
                  <TableRow>
                    {/* <TableHead>Submission Name and Date</TableHead> */}
                    {/* <TableHead>Test Status</TableHead> */}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {userSubmissions?.map((submission) => {
                    const date = formattedSubmissionDateTime(
                      new Date(submission._creationTime),
                    );

                    return (
                      <TableRow key={submission._id}>
                        <TableCell
                          className="cursor-pointer"
                          onClick={() => setSelectedSubmission(submission)}
                        >
                          <div className="font-medium">{submission.title}</div>
                          <div className="hidden text-sm text-muted-foreground md:inline">
                            {date}
                          </div>
                        </TableCell>
                        <TableCell className="flex justify-end">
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
                            onClick={() => handleCopyCode(submission)}
                          >
                            <Hint description={"Copy Code"} sideOffset={15}>
                              <ClipboardDocumentListIcon
                                className=""
                                width={20}
                              />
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
          </div>
        );
      default:
        return <div className="p-4">No tab content available.</div>;
    }
  };

  return (
    <ResizablePanelGroup direction="horizontal" className="w-full">
      <ResizablePanel defaultSize={40} className="m-4 w-full">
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

          <div className="rounded-b-lg bg-primary-foreground">
            {getContentForTab(activeTab)}
          </div>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={60} className="h-screen w-full">
        <div className="m-4 w-full">
          <CodePlayground
            files={
              selectedSubmissionConfig
                ? selectedSubmissionConfig.files
                : defaultConfig.files
            }
            customSetup={
              selectedSubmissionConfig
                ? selectedSubmissionConfig.customSetup
                : defaultConfig.customSetup
            }
            template={
              selectedSubmissionConfig
                ? selectedSubmissionConfig.template
                : defaultConfig.template
            }
            resetToDefaultConfig={handleResetToDefaultConfig}
          />
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
