"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";

import {
  Columns2,
  GripVertical,
  MoreVertical,
  Plus,
  Rows2,
  SquareX,
  X,
} from "lucide-react";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { useLayout } from "./LayoutContext";
import Challenges from "./Panels/Challenges";
import ConsoleFeed from "./Panels/ConsoleFeed";
import Description from "./Panels/Description";
import FileExplorer from "./Panels/FileExplorer";
import MonacoEditor from "./Panels/MonacoEditor";
import Notes from "./Panels/Notes";
import Preview from "./Panels/Preview";
import SavedCode from "./Panels/SavedCode";
import Solutions from "./Panels/Solutions";
import Tests from "./Panels/Tests";
import Whiteboard from "./Panels/Whiteboard";

// Types
type PanelType = "horizontal" | "vertical";
type TabContentType =
  | "editor"
  | "preview"
  | "console"
  | "whiteboard"
  | "description"
  | "solutions"
  | "notes"
  | "challenges"
  | "file-explorer"
  | "saved-code"
  | "tests";
type EditorLanguage = "javascript" | "typescript" | "html" | "css" | "react";
type EditorTheme = "vs-dark" | "vs-light";
export type LayoutPreset =
  | "2-column"
  | "2x2-grid"
  | "3-column"
  | "3x3-grid"
  | "mobile";

interface Tab {
  id: string;
  title: string;
  contentType: TabContentType;
  language?: EditorLanguage;
}

interface Panel {
  id: string;
  type: PanelType;
  children: (Panel | Tab)[];
  activeTab?: string | null;
}

interface WorkspaceState {
  layout: Panel;
  tabContents: Map<string, string>;
  editorTheme: EditorTheme;
}

type Action =
  | { type: "ADD_TAB"; payload: { panelId: string; tab: Tab } }
  | { type: "OPEN_TAB"; payload: { panelId: string; tab: Tab } }
  | { type: "CLOSE_TAB"; payload: { panelId: string; tabId: string } }
  | {
      type: "SET_ACTIVE_TAB";
      payload: { panelId: string; tabId: string | null };
    }
  | { type: "SPLIT_PANEL"; payload: { panelId: string; direction: PanelType } }
  | { type: "CLOSE_PANEL"; payload: { panelId: string } }
  | {
      type: "MOVE_TAB";
      payload: { fromPanelId: string; toPanelId: string; tabId: string };
    }
  | { type: "UPDATE_TAB_CONTENT"; payload: { tabId: string; content: string } }
  | { type: "SET_EDITOR_THEME"; payload: { theme: EditorTheme } }
  | {
      type: "SET_EDITOR_LANGUAGE";
      payload: { tabId: string; language: EditorLanguage };
    }
  | { type: "LOAD_WORKSPACE"; payload: WorkspaceState }
  | { type: "SET_LAYOUT"; payload: { layout: Panel } };

const WorkspaceContext = createContext<{
  state: WorkspaceState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

function workspaceReducer(
  state: WorkspaceState,
  action: Action,
): WorkspaceState {
  switch (action.type) {
    case "ADD_TAB":
    case "OPEN_TAB": {
      const newLayout = addTab(
        state.layout,
        action.payload.panelId,
        action.payload.tab,
      );
      return {
        ...state,
        layout: newLayout,
        tabContents: new Map(state.tabContents).set(action.payload.tab.id, ""),
      };
    }
    case "CLOSE_TAB": {
      const newLayout = closeTab(
        state.layout,
        action.payload.panelId,
        action.payload.tabId,
      );
      return {
        ...state,
        layout: newLayout,
        tabContents: new Map(state.tabContents),
      };
    }
    case "SET_ACTIVE_TAB": {
      const newLayout = setActiveTab(
        state.layout,
        action.payload.panelId,
        action.payload.tabId,
      );
      return { ...state, layout: newLayout };
    }
    case "SPLIT_PANEL": {
      const newLayout = splitPanel(
        state.layout,
        action.payload.panelId,
        action.payload.direction,
      );
      return { ...state, layout: newLayout };
    }
    case "CLOSE_PANEL": {
      const newLayout = closePanel(state.layout, action.payload.panelId);
      return { ...state, layout: newLayout };
    }
    case "MOVE_TAB": {
      const newLayout = moveTab(
        state.layout,
        action.payload.fromPanelId,
        action.payload.toPanelId,
        action.payload.tabId,
      );
      return { ...state, layout: newLayout };
    }
    case "UPDATE_TAB_CONTENT":
      return {
        ...state,
        tabContents: new Map(state.tabContents).set(
          action.payload.tabId,
          action.payload.content,
        ),
      };
    case "SET_EDITOR_THEME":
      return { ...state, editorTheme: action.payload.theme };
    case "SET_EDITOR_LANGUAGE":
      return {
        ...state,
        layout: updateTabLanguage(
          state.layout,
          action.payload.tabId,
          action.payload.language,
        ),
      };
    case "LOAD_WORKSPACE":
      return {
        ...action.payload,
        tabContents: new Map(Object.entries(action.payload.tabContents)),
      };
    case "SET_LAYOUT":
      return {
        ...state,
        layout: action.payload.layout,
      };
    default:
      return state;
  }
}

// Helper functions
function addTab(layout: Panel, panelId: string, newTab: Tab): Panel {
  if (layout.id === panelId) {
    return {
      ...layout,
      children: [...layout.children, newTab],
      activeTab: newTab.id,
    };
  }
  return {
    ...layout,
    children: layout.children.map((child) =>
      "type" in child ? addTab(child, panelId, newTab) : child,
    ),
  };
}

function closeTab(layout: Panel, panelId: string, tabId: string): Panel {
  if (layout.id === panelId) {
    const newChildren = layout.children.filter((child) => child.id !== tabId);
    const newActiveTab =
      layout.activeTab === tabId ? newChildren[0]?.id : layout.activeTab;
    return { ...layout, children: newChildren, activeTab: newActiveTab };
  }
  return {
    ...layout,
    children: layout.children.map((child) =>
      "type" in child ? closeTab(child, panelId, tabId) : child,
    ),
  };
}

function setActiveTab(
  layout: Panel,
  panelId: string,
  tabId: string | null,
): Panel {
  if (layout.id === panelId) {
    return { ...layout, activeTab: tabId };
  }
  return {
    ...layout,
    children: layout.children.map((child) =>
      "type" in child ? setActiveTab(child, panelId, tabId) : child,
    ),
  };
}

function splitPanel(
  layout: Panel,
  panelId: string,
  direction: PanelType,
): Panel {
  if (layout.id === panelId) {
    const newPanel1: Panel = {
      id: `${layout.id}-1`,
      type: "vertical",
      children: [...layout.children],
      activeTab: layout.activeTab,
    };
    const newPanel2: Panel = {
      id: `${layout.id}-2`,
      type: "vertical",
      children: [],
    };
    return {
      ...layout,
      type: direction,
      children: [newPanel1, newPanel2],
      activeTab: undefined,
    };
  }
  return {
    ...layout,
    children: layout.children.map((child) =>
      "type" in child ? splitPanel(child, panelId, direction) : child,
    ),
  };
}

function closePanel(layout: Panel, panelId: string): Panel {
  if (
    layout.children.some((child) => "type" in child && child.id === panelId)
  ) {
    const newChildren = layout.children
      .filter((child) => !("type" in child) || child.id !== panelId)
      .flatMap((child) =>
        "type" in child && child.id === panelId ? child.children : [child],
      );
    return {
      ...layout,
      children: newChildren,
      activeTab: newChildren[0]?.id,
    };
  }
  return {
    ...layout,
    children: layout.children.map((child) =>
      "type" in child ? closePanel(child, panelId) : child,
    ),
  };
}

function moveTab(
  layout: Panel,
  fromPanelId: string,
  toPanelId: string,
  tabId: string,
): Panel {
  let movedTab: Tab | null = null;

  const sourcePanel = removeTabFromPanel(layout, fromPanelId, tabId, (tab) => {
    movedTab = tab;
  });

  if (!movedTab) return layout;

  return addTabToPanel(sourcePanel, toPanelId, movedTab);
}

function removeTabFromPanel(
  layout: Panel,
  panelId: string,
  tabId: string,
  onRemove: (tab: Tab) => void,
): Panel {
  if (layout.id === panelId) {
    const tab = layout.children.find((child) => child.id === tabId) as Tab;
    if (tab) onRemove(tab);
    const newChildren = layout.children.filter((child) => child.id !== tabId);
    const newActiveTab =
      layout.activeTab === tabId ? newChildren[0]?.id : layout.activeTab;
    return { ...layout, children: newChildren, activeTab: newActiveTab };
  }
  return {
    ...layout,
    children: layout.children.map((child) =>
      "type" in child
        ? removeTabFromPanel(child, panelId, tabId, onRemove)
        : child,
    ),
  };
}

function addTabToPanel(layout: Panel, panelId: string, tab: Tab): Panel {
  if (layout.id === panelId) {
    return {
      ...layout,
      children: [...layout.children, tab],
      activeTab: tab.id,
    };
  }
  return {
    ...layout,
    children: layout.children.map((child) =>
      "type" in child ? addTabToPanel(child, panelId, tab) : child,
    ),
  };
}

function updateTabLanguage(
  layout: Panel,
  tabId: string,
  language: EditorLanguage,
): Panel {
  return {
    ...layout,
    children: layout.children.map((child) => {
      if ("type" in child) {
        return updateTabLanguage(child, tabId, language);
      } else if (child.id === tabId) {
        return { ...child, language };
      }
      return child;
    }),
  };
}

function useElementWidth(ref: React.RefObject<HTMLElement>) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setWidth(entry.contentRect.width);
      }
    });

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return width;
}

function PanelComponent({ panel }: { panel: Panel }) {
  const { dispatch } = useContext(WorkspaceContext)!;
  const [showAddTabPanel, setShowAddTabPanel] = useState(false);
  const [, drop] = useDrop({
    accept: "TAB",
    drop: (item: { id: string; panelId: string }) => {
      if (item.panelId !== panel.id) {
        dispatch({
          type: "MOVE_TAB",
          payload: {
            fromPanelId: item.panelId,
            toPanelId: panel.id,
            tabId: item.id,
          },
        });
      }
    },
  });

  const containerRef = useRef<HTMLDivElement>(null);
  const containerWidth = useElementWidth(containerRef);

  const handleSplitPanel = (direction: PanelType) => {
    dispatch({
      type: "SPLIT_PANEL",
      payload: { panelId: panel.id, direction: direction },
    });
  };

  const handleClosePanel = () => {
    dispatch({ type: "CLOSE_PANEL", payload: { panelId: panel.id } });
  };

  const handleAddTab = (contentType: TabContentType) => {
    const newTab: Tab = {
      id: `tab-${Date.now()}`,
      title: contentType.charAt(0).toUpperCase() + contentType.slice(1),
      contentType: contentType,
      language: contentType === "editor" ? "javascript" : undefined,
    };
    dispatch({ type: "ADD_TAB", payload: { panelId: panel.id, tab: newTab } });
    setShowAddTabPanel(false);
  };

  const handleShowAddTabPanel = () => {
    setShowAddTabPanel(true);
    dispatch({
      type: "SET_ACTIVE_TAB",
      payload: { panelId: panel.id, tabId: null },
    });
  };

  const handleTabChange = (value: string) => {
    if (value === "add-tab-panel") {
      handleShowAddTabPanel();
    } else {
      dispatch({
        type: "SET_ACTIVE_TAB",
        payload: { panelId: panel.id, tabId: value },
      });
      setShowAddTabPanel(false);
    }
  };

  const activeTabValue = showAddTabPanel
    ? "add-tab-panel"
    : panel.activeTab || "";

  return (
    <div ref={drop as any} className="flex size-full flex-col">
      <Tabs
        value={activeTabValue}
        className="m-0 flex size-full flex-col"
        onValueChange={handleTabChange}
      >
        <div ref={containerRef} className="flex w-full bg-card">
          <div className="flex-shrink-0">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleShowAddTabPanel}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Add a new tab</p>
              </TooltipContent>
            </Tooltip>
          </div>
          <TabsList className="min-w-0 flex-shrink flex-grow justify-start overflow-x-auto overflow-y-hidden whitespace-nowrap bg-inherit">
            {panel.children.map((child) =>
              "title" in child ? (
                <DraggableTab key={child.id} tab={child} panelId={panel.id} />
              ) : null,
            )}
          </TabsList>
          <div className="flex-shrink-0">
            {containerWidth > 200 ? (
              <div className="flex">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleSplitPanel("vertical")}
                    >
                      <Rows2 className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Split panel vertically</p>
                  </TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleSplitPanel("horizontal")}
                    >
                      <Columns2 className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Split panel horizontally</p>
                  </TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleClosePanel}
                    >
                      <SquareX className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Close panel</p>
                  </TooltipContent>
                </Tooltip>
              </div>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    onClick={() => handleSplitPanel("vertical")}
                  >
                    <Rows2 className="mr-2 h-4 w-4" />
                    Split Vertically
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => handleSplitPanel("horizontal")}
                  >
                    <Columns2 className="mr-2 h-4 w-4" />
                    Split Horizontally
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleClosePanel}>
                    <SquareX className="mr-2 h-4 w-4" />
                    Close Panel
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>

        {showAddTabPanel || panel.children.length === 0 ? (
          <div className="flex-grow overflow-auto rounded-b-lg border">
            <div className="flex h-full flex-col items-center gap-4 p-4">
              <h2 className="text-lg font-semibold">Add a new tab</h2>
              {containerWidth < 400 ? (
                // Compact list view for small screens
                <div className="w-full space-y-2">
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => handleAddTab("editor")}
                  >
                    Editor
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => handleAddTab("preview")}
                  >
                    Preview
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => handleAddTab("console")}
                  >
                    Console
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => handleAddTab("whiteboard")}
                  >
                    Whiteboard
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => handleAddTab("description")}
                  >
                    Description
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => handleAddTab("solutions")}
                  >
                    Solutions
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => handleAddTab("challenges")}
                  >
                    Challenges
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => handleAddTab("file-explorer")}
                  >
                    File Explorer
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => handleAddTab("notes")}
                  >
                    Notes
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => handleAddTab("saved-code")}
                  >
                    Saved Code
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => handleAddTab("tests")}
                  >
                    Tests
                  </Button>
                </div>
              ) : (
                // Original grid view for larger screens
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                  <Button onClick={() => handleAddTab("editor")}>Editor</Button>
                  <Button onClick={() => handleAddTab("preview")}>
                    Preview
                  </Button>
                  <Button onClick={() => handleAddTab("console")}>
                    Console
                  </Button>
                  <Button onClick={() => handleAddTab("whiteboard")}>
                    Whiteboard
                  </Button>
                  <Button onClick={() => handleAddTab("description")}>
                    Description
                  </Button>
                  <Button onClick={() => handleAddTab("solutions")}>
                    Solutions
                  </Button>
                  <Button onClick={() => handleAddTab("challenges")}>
                    Challenges
                  </Button>
                  <Button onClick={() => handleAddTab("file-explorer")}>
                    File Explorer
                  </Button>
                  <Button onClick={() => handleAddTab("notes")}>Notes</Button>
                  <Button onClick={() => handleAddTab("saved-code")}>
                    Saved Code
                  </Button>
                  <Button onClick={() => handleAddTab("tests")}>Tests</Button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex-grow overflow-auto">
            {panel.children.map((child) =>
              "title" in child ? (
                <TabsContent
                  key={child.id}
                  value={child.id}
                  className="size-full"
                >
                  <TabContent tabId={child.id} />
                </TabsContent>
              ) : null,
            )}
          </div>
        )}
      </Tabs>
    </div>
  );
}

function DraggableTab({ tab, panelId }: { tab: Tab; panelId: string }) {
  const { dispatch } = useContext(WorkspaceContext)!;
  const [{ isDragging }, drag] = useDrag({
    type: "TAB",
    item: { id: tab.id, panelId },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  });

  return (
    <div
      ref={drag as any}
      className={`cursor-move ${isDragging ? "opacity-50" : ""}`}
    >
      <TabsTrigger value={tab.id} className="flex items-center gap-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <GripVertical className="h-4 w-4" />
          </TooltipTrigger>
          <TooltipContent>
            <p>Draggable Tab</p>
          </TooltipContent>
        </Tooltip>
        {tab.title}
        <Button
          variant="ghost"
          size="icon"
          className="ml-2 h-4 w-4"
          onClick={(e) => {
            e.stopPropagation();
            dispatch({
              type: "CLOSE_TAB",
              payload: { panelId, tabId: tab.id },
            });
          }}
        >
          <X className="h-3 w-3" />
        </Button>
      </TabsTrigger>
    </div>
  );
}

function TabContent({ tabId }: { tabId: string }) {
  const { state } = useContext(WorkspaceContext)!;
  const content = state.tabContents.get(tabId) || "";
  const tab = findTabById(state.layout, tabId);

  switch (tab?.contentType) {
    case "editor":
      return <MonacoEditor />;
    case "preview":
      return <Preview />;
    case "console":
      return <ConsoleFeed />;
    case "whiteboard":
      return <Whiteboard />;
    case "description":
      return <Description />;
    case "notes":
      return <Notes />;
    case "solutions":
      return <Solutions />;
    case "challenges":
      return <Challenges />;
    case "file-explorer":
      return <FileExplorer />;
    case "saved-code":
      return <SavedCode />;
    case "tests":
      return <Tests />;
    default:
      return <div className="p-4">{content}</div>;
  }
}

function renderLayout(layout: Panel): React.ReactNode {
  if (layout.children.every((child) => "title" in child)) {
    return <PanelComponent panel={layout} />;
  }

  return (
    <ResizablePanelGroup direction={layout.type} className="min-h-0">
      {layout.children.map((child, index) => (
        <React.Fragment key={child.id}>
          <ResizablePanel
            className="rounded-lg"
            minSize={15}
            defaultSize={100 / layout.children.length}
          >
            {renderLayout(child as Panel)}
          </ResizablePanel>
          {index < layout.children.length - 1 && (
            <ResizableHandle
              className={layout.type === "vertical" ? "my-1 h-2" : "w-2"}
            />
          )}
        </React.Fragment>
      ))}
    </ResizablePanelGroup>
  );
}

function findTabById(layout: Panel, tabId: string): Tab | null {
  for (const child of layout.children) {
    if ("title" in child && child.id === tabId) {
      return child;
    } else if ("type" in child) {
      const result = findTabById(child, tabId);
      if (result) return result;
    }
  }
  return null;
}

export function AdvancedPlayground() {
  const { layout } = useLayout();

  // Initialize state by checking localStorage first
  const initialState = useMemo(() => {
    const savedState = localStorage.getItem("workspaceState");
    if (savedState) {
      try {
        const parsedState = JSON.parse(savedState);
        return {
          ...parsedState,
          tabContents: new Map(Object.entries(parsedState.tabContents)),
        };
      } catch (error) {
        console.error("Error loading workspace state:", error);
      }
    }
    // Fall back to default state if no saved state exists
    return {
      layout: createPresetLayout(layout),
      tabContents: new Map(),
      editorTheme: "vs-dark",
    };
  }, []); // Empty dependency array as this should only run once

  const [state, dispatch] = useReducer(workspaceReducer, initialState);
  const contextValue = useMemo(() => ({ state, dispatch }), [state]);

  // Save state changes to localStorage
  useEffect(() => {
    localStorage.setItem(
      "workspaceState",
      JSON.stringify({
        ...state,
        tabContents: Object.fromEntries(state.tabContents),
      }),
    );
  }, [state]);

  // Only update layout when preset changes and no saved state exists
  useEffect(() => {
    const savedState = localStorage.getItem("workspaceState");
    if (!savedState) {
      dispatch({
        type: "SET_LAYOUT",
        payload: { layout: createPresetLayout(layout) },
      });
    }
  }, [layout]);

  return (
    <DndProvider backend={HTML5Backend}>
      <WorkspaceContext.Provider value={contextValue}>
        <div className="flex h-full w-full flex-col overflow-hidden bg-background text-foreground">
          <div className="flex-grow overflow-hidden">
            {renderLayout(state.layout)}
          </div>
        </div>
      </WorkspaceContext.Provider>
    </DndProvider>
  );
}

export function createPresetLayout(preset: LayoutPreset): Panel {
  switch (preset) {
    case "2-column":
      return {
        id: "root",
        type: "horizontal",
        children: [
          {
            id: "left",
            type: "vertical",
            children: [
              {
                id: "tab1",
                title: "Editor",
                contentType: "editor",
                language: "javascript",
              },
            ],
            activeTab: "tab1",
          },
          {
            id: "right",
            type: "vertical",
            children: [
              { id: "tab2", title: "Preview", contentType: "preview" },
            ],
            activeTab: "tab2",
          },
        ],
      };
    case "2x2-grid":
      return {
        id: "root",
        type: "vertical",
        children: [
          {
            id: "top",
            type: "horizontal",
            children: [
              {
                id: "top-left",
                type: "vertical",
                children: [
                  {
                    id: "tab1",
                    title: "Editor",
                    contentType: "editor",
                    language: "javascript",
                  },
                ],
                activeTab: "tab1",
              },
              {
                id: "top-right",
                type: "vertical",
                children: [
                  { id: "tab2", title: "Preview", contentType: "preview" },
                ],
                activeTab: "tab2",
              },
            ],
          },
          {
            id: "bottom",
            type: "horizontal",
            children: [
              {
                id: "bottom-left",
                type: "vertical",
                children: [
                  { id: "tab3", title: "Console", contentType: "console" },
                ],
                activeTab: "tab3",
              },
              {
                id: "bottom-right",
                type: "vertical",
                children: [
                  {
                    id: "tab4",
                    title: "Description",
                    contentType: "description",
                  },
                ],
                activeTab: "tab4",
              },
            ],
          },
        ],
      };
    case "3-column":
      return {
        id: "root",
        type: "horizontal",
        children: [
          {
            id: "left",
            type: "vertical",
            children: [
              {
                id: "tab1",
                title: "Editor",
                contentType: "editor",
                language: "javascript",
              },
            ],
            activeTab: "tab1",
          },
          {
            id: "middle",
            type: "vertical",
            children: [
              { id: "tab2", title: "Preview", contentType: "preview" },
            ],
            activeTab: "tab2",
          },
          {
            id: "right",
            type: "vertical",
            children: [
              { id: "tab3", title: "Console", contentType: "console" },
            ],
            activeTab: "tab3",
          },
        ],
      };
    case "3x3-grid":
      return {
        id: "root",
        type: "vertical",
        children: [
          {
            id: "top",
            type: "horizontal",
            children: [
              {
                id: "top-left",
                type: "vertical",
                children: [
                  {
                    id: "tab1",
                    title: "Editor 1",
                    contentType: "editor",
                    language: "javascript",
                  },
                ],
                activeTab: "tab1",
              },
              {
                id: "top-middle",
                type: "vertical",
                children: [
                  {
                    id: "tab2",
                    title: "Editor 2",
                    contentType: "editor",
                    language: "html",
                  },
                ],
                activeTab: "tab2",
              },
              {
                id: "top-right",
                type: "vertical",
                children: [
                  {
                    id: "tab3",
                    title: "Editor 3",
                    contentType: "editor",
                    language: "css",
                  },
                ],
                activeTab: "tab3",
              },
            ],
          },
          {
            id: "middle",
            type: "horizontal",
            children: [
              {
                id: "middle-left",
                type: "vertical",
                children: [
                  { id: "tab4", title: "Preview", contentType: "preview" },
                ],
                activeTab: "tab4",
              },
              {
                id: "middle-middle",
                type: "vertical",
                children: [
                  { id: "tab5", title: "Console", contentType: "console" },
                ],
                activeTab: "tab5",
              },
              {
                id: "middle-right",
                type: "vertical",
                children: [
                  {
                    id: "tab6",
                    title: "Whiteboard",
                    contentType: "whiteboard",
                  },
                ],
                activeTab: "tab6",
              },
            ],
          },
          {
            id: "bottom",
            type: "horizontal",
            children: [
              {
                id: "bottom-left",
                type: "vertical",
                children: [
                  {
                    id: "tab7",
                    title: "Description",
                    contentType: "description",
                  },
                ],
                activeTab: "tab7",
              },
              {
                id: "bottom-middle",
                type: "vertical",
                children: [
                  { id: "tab8", title: "Solutions", contentType: "solutions" },
                ],
                activeTab: "tab8",
              },
              {
                id: "bottom-right",
                type: "vertical",
                children: [
                  {
                    id: "tab9",
                    title: "Notes",
                    contentType: "editor",
                  },
                ],
                activeTab: "tab9",
              },
            ],
          },
        ],
      };
    case "mobile":
      return {
        id: "root",
        type: "vertical",
        children: [
          {
            id: "main",
            type: "vertical",
            children: [
              {
                id: "tab1",
                title: "Editor",
                contentType: "editor",
                language: "javascript",
              },
            ],
            activeTab: "tab1",
          },
        ],
      };
    default:
      return createPresetLayout("2-column"); // Fallback to 2-column layout
  }
}
