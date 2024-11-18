import { FC, ReactNode, useEffect, useState } from "react";

import {
  BarChart,
  Check,
  Computer,
  FolderDown,
  ListIcon,
  NotepadTextDashed,
  Pencil,
  Plus,
  Save,
  Terminal,
  TestTube,
  X,
} from "lucide-react";
import { useParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TopicHandle } from "@/lib/types";
import { cn } from "@/lib/utils";

import Challenges from "./Challenges";
import Console from "./Console";
import Description from "./Description";
import FileExplorer from "./FileExplorer";
import Notes from "./Notes";
import Preview from "./Preview";
import SavedCode from "./SavedCode";
import Solutions from "./Solutions";
import Tests from "./Tests";
import WhiteboardPanel from "./Whiteboard";

interface Tab {
  enabled: boolean;
  title: string;
  component: ReactNode;
  icon?: FC<{ className?: string }>;
  description: string;
  footer: string;
}

interface CustomProps {
  defaultTabs?: string[];
}

export default function Custom({ defaultTabs = [] }: CustomProps) {
  const { topic, challengeHandle } = useParams<{
    topic: TopicHandle;
    challengeHandle: string;
  }>();

  const tabsList: Tab[] = [
    {
      enabled: true,
      title: "Whiteboard",
      component: <WhiteboardPanel />,
      icon: BarChart,
      description: "Brainstorm and sketch out ideas.",
      footer: "Best for planning and drafting.",
    },
    {
      enabled: true,
      title: "Challenges",
      component: <Challenges />,
      icon: ListIcon,
      description: "Tackle coding challenges.",
      footer: "Improve your coding skills.",
    },
    {
      enabled: false,
      title: "Console",
      component: <Console />,
      icon: Terminal,
      description: "Debug and test your code.",
      footer: "Essential for troubleshooting.",
    },
    {
      enabled: true,
      title: "Description",
      component: <Description />,
      icon: NotepadTextDashed,
      description: "View and edit descriptions.",
      footer: "Provide context and details.",
    },
    {
      enabled: true,
      title: "Solutions",
      component: <Solutions />,
      icon: Check,
      description: "See the solutions to challenges.",
      footer: "Learn and compare approaches.",
    },
    {
      enabled: false,
      title: "File explorer",
      component: <FileExplorer />,
      icon: FolderDown,
      description: "Manage your project files.",
      footer: "Organize your work efficiently.",
    },
    {
      enabled: true,
      title: "Notes",
      component: <Notes />,
      icon: Pencil,
      description: "Take and organize notes.",
      footer: "Keep track of important points.",
    },
    {
      enabled: false,
      title: "Preview",
      component: <Preview />,
      icon: Computer,
      description: "Preview your work.",
      footer: "See how your project looks.",
    },
    {
      enabled: true,
      title: "Saved code",
      component: <SavedCode />,
      icon: Save,
      description: "Access your saved code snippets.",
      footer: "Reuse and reference past work.",
    },
    {
      enabled: false,
      title: "Tests",
      component: <Tests />,
      icon: TestTube,
      description: "Run and manage tests.",
      footer: "Ensure your code works correctly.",
    },
  ];

  const [activeTabs, setActiveTabs] = useState<string[]>([...defaultTabs]);
  const [selectedTab, setSelectedTab] = useState<string | null>(
    defaultTabs ? defaultTabs[0] : null,
  );
  const [showSelectionScreen, setShowSelectionScreen] = useState(false);
  const [mountedTabs, setMountedTabs] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (selectedTab) {
      setMountedTabs((prev) => new Set(prev).add(selectedTab));
    }
  }, [selectedTab]);

  const handleAddTab = (tab: Tab) => {
    if (!activeTabs.includes(tab.title)) {
      setActiveTabs([...activeTabs, tab.title]);
    }
    setSelectedTab(tab.title);
    setShowSelectionScreen(false);
  };

  const handleRemoveTab = (tabTitle: string) => {
    const updatedTabs = activeTabs.filter((title) => title !== tabTitle);
    setActiveTabs(updatedTabs);
    if (selectedTab === tabTitle) {
      setSelectedTab(updatedTabs.length ? updatedTabs[0] : null);
    }
  };

  const handleSelectTab = (tabTitle: string) => {
    setSelectedTab(tabTitle);
    setShowSelectionScreen(false);
  };

  return (
    <Card className="flex size-full flex-col rounded-lg">
      <div className="flex items-center space-x-2 border-b-2">
        <Button onClick={() => setShowSelectionScreen(true)} variant="ghost">
          <Plus width={15} />
        </Button>
        <div className="flex overflow-auto">
          {activeTabs.map((tabTitle) => (
            <div key={tabTitle} className="relative">
              <Button
                onClick={() => handleSelectTab(tabTitle)}
                variant="ghost"
                className={cn(
                  "relative",
                  selectedTab === tabTitle ? "text-primary" : "",
                )}
              >
                {tabTitle}
              </Button>
              <span
                className={cn(
                  selectedTab === tabTitle
                    ? "absolute right-1 top-0 mb-10 ml-10 cursor-pointer text-primary hover:text-white"
                    : "hidden",
                )}
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemoveTab(tabTitle);
                }}
              >
                <X width={10} />
              </span>
            </div>
          ))}
        </div>
      </div>
      {showSelectionScreen || activeTabs.length === 0 ? (
        <CardContent className="sm-grid-cols-3 grid size-full grid-cols-2 grid-rows-3 gap-4 overflow-auto p-4">
          {tabsList
            .filter((tab) => tab.enabled)
            .map((tab) => (
              <Card
                key={tab.title}
                onClick={() => handleAddTab(tab)}
                className="cursor-pointer"
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-sm sm:text-lg">
                    {/* {tab.icon && <tab.icon className="h-5 w-5" />} */}
                    {tab.title}
                  </CardTitle>
                  {/* <CardDescription>{tab.description}</CardDescription> */}
                </CardHeader>
                {/* <CardContent className="flex items-center justify-center align-middle"></CardContent> */}
                <CardFooter>
                  <p className="text-xs sm:text-sm">{tab.footer}</p>
                </CardFooter>
              </Card>
            ))}
        </CardContent>
      ) : (
        <CardContent className="size-full overflow-auto p-0">
          {tabsList.map(
            (tab) =>
              mountedTabs.has(tab.title) && (
                <div
                  key={tab.title}
                  className={cn(
                    selectedTab === tab.title ? "block" : "hidden",
                    "size-full",
                  )}
                >
                  {tab.component}
                </div>
              ),
          )}
        </CardContent>
      )}
    </Card>
  );
}
