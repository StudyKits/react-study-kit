import { useState } from "react";

import { useSandpack } from "@codesandbox/sandpack-react";

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";

import { useLayout } from "./LayoutContext";
import CodeEditor from "./Panels/CodeEditor";
import Console from "./Panels/Console";
import Custom from "./Panels/Custom";
import Description from "./Panels/Description";
import FileExplorer from "./Panels/FileExplorer";
import Notes from "./Panels/Notes";
import Preview from "./Panels/Preview";
import SavedCode from "./Panels/SavedCode";
import Solutions from "./Panels/Solutions";
import Tests from "./Panels/Tests";

type ResizablePlaygroundProps = {};

export const ResizablePlayground = ({}: ResizablePlaygroundProps) => {
  const { layout } = useLayout();
  const [mounted, setMounted] = useState(false);
  const { sandpack, dispatch } = useSandpack();

  // useEffect(() => {
  //   if (mounted == true) {
  //     setTimeout(() => {
  //       console.log("runSandpack");
  //       sandpack.runSandpack();
  //       // dispatch({ type: "refresh" });
  //     }, 100);

  //     return;
  //   }

  //   setMounted(true);
  // }, [layout]);

  const renderChildrenPanels = () => {
    if (layout === "2-columns") {
      return (
        <>
          <ResizablePanel defaultSize={100 / 2} id="2-columns-left" order={1}>
            <Description />
          </ResizablePanel>
          <ResizableHandle className="mx-1 w-2" />
          <ResizablePanel defaultSize={100 / 2} id="2-columns-right" order={2}>
            <Solutions />
          </ResizablePanel>
        </>
      );
    }

    if (layout === "3-columns") {
      return (
        <>
          <ResizablePanel
            defaultSize={10}
            id="3-columns-left"
            order={1}
            minSize={10}
          >
            <FileExplorer />
          </ResizablePanel>
          <ResizableHandle className="mx-1 w-2" />
          <ResizablePanel defaultSize={50} id="3-columns-middle" order={2}>
            <CodeEditor />
          </ResizablePanel>
          <ResizableHandle className="mx-1 w-2" />
          <ResizablePanel defaultSize={40} id="3-columns-right" order={3}>
            <Preview />
          </ResizablePanel>
        </>
      );
    }

    if (layout === "2x2-grid") {
      return (
        <>
          <ResizablePanel defaultSize={100 / 2} id="2x2-grid-left" order={1}>
            <ResizablePanelGroup direction="vertical">
              <ResizablePanel
                defaultSize={100 / 2}
                id="2x2-grid-left-top-left"
                order={2}
              >
                <CodeEditor />
              </ResizablePanel>
              <ResizableHandle className="my-2 h-2" />
              <ResizablePanel
                defaultSize={100 / 2}
                id="2x2-grid-left-bottom-left"
                order={3}
              >
                <Preview />
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
          <ResizableHandle className="mx-1 w-2" />
          <ResizablePanel defaultSize={100 / 2} id="2x2-grid-right" order={4}>
            <ResizablePanelGroup direction="vertical">
              <ResizablePanel
                defaultSize={100 / 2}
                id="2x2-grid-right-top-left"
                order={5}
              >
                <Console />
              </ResizablePanel>
              <ResizableHandle className="my-2 h-2" />
              <ResizablePanel
                defaultSize={100 / 2}
                id="2x2-grid-right-bottom-left"
                order={6}
              >
                <Tests />
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </>
      );
    }

    if (layout === "3x3-grid") {
      return (
        <>
          <ResizablePanel defaultSize={100 / 3} id="3x3-grid-left" order={1}>
            <ResizablePanelGroup direction="vertical">
              <ResizablePanel
                defaultSize={100 / 2}
                id="3x3-grid-left-top-left"
                order={2}
              >
                <Description />
              </ResizablePanel>
              <ResizableHandle className="my-2 h-2" />
              <ResizablePanel
                defaultSize={100 / 2}
                id="3x3-grid-left-bottom-left"
                order={3}
              >
                <Solutions />
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
          <ResizableHandle className="mx-1 w-2" />
          <ResizablePanel defaultSize={100 / 3} id="3x3-grid-middle" order={4}>
            <ResizablePanelGroup direction="vertical">
              <ResizablePanel
                defaultSize={100 / 2}
                id="3x3-grid-middle-top-middle"
                order={5}
              >
                <CodeEditor />
              </ResizablePanel>
              <ResizableHandle className="my-2 h-2" />
              <ResizablePanel
                defaultSize={100 / 2}
                id="3x3-grid-middle-bottom-middle"
                order={6}
              >
                <Preview />
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
          <ResizableHandle className="mx-1 w-2" />
          <ResizablePanel defaultSize={100 / 3} id="3x3-grid-right" order={7}>
            <ResizablePanelGroup direction="vertical">
              <ResizablePanel
                defaultSize={100 / 2}
                id="3x3-grid-right-top-left"
                order={8}
              >
                <Console />
              </ResizablePanel>
              <ResizableHandle className="my-2 h-2" />
              <ResizablePanel
                defaultSize={100 / 2}
                id="3x3-grid-right-bottom-left"
                order={9}
              >
                <Tests />
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </>
      );
    }

    if (layout === "test") {
      return (
        <>
          <ResizablePanel defaultSize={100 / 2} id="2-columns-left" order={1}>
            <Custom />
          </ResizablePanel>
          <ResizableHandle className="mx-1 w-2" />
          <ResizablePanel defaultSize={100 / 2} id="2-columns-right" order={2}>
            <SavedCode />
          </ResizablePanel>
        </>
      );
    }

    if (layout === "test2") {
      return (
        <>
          <ResizablePanel defaultSize={100 / 3} id="3x3-grid-left" order={1}>
            <ResizablePanelGroup direction="vertical">
              <ResizablePanel
                defaultSize={100 / 2}
                id="3x3-grid-left-top-left"
                order={2}
              >
                <Custom />
              </ResizablePanel>
              <ResizableHandle className="my-2 h-2" />
              <ResizablePanel
                defaultSize={100 / 2}
                id="3x3-grid-left-bottom-left"
                order={3}
              >
                <Notes />
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
          <ResizableHandle className="mx-1 w-2" />
          <ResizablePanel defaultSize={100 / 3} id="3x3-grid-middle" order={4}>
            <ResizablePanelGroup direction="vertical">
              <ResizablePanel
                defaultSize={100 / 2}
                id="3x3-grid-middle-top-middle"
                order={5}
              >
                <CodeEditor />
              </ResizablePanel>
              <ResizableHandle className="my-2 h-2" />
              <ResizablePanel
                defaultSize={100 / 2}
                id="3x3-grid-middle-bottom-middle"
                order={6}
              >
                <Preview />
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
          <ResizableHandle className="mx-1 w-2" />
          <ResizablePanel defaultSize={100 / 3} id="3x3-grid-right" order={7}>
            <ResizablePanelGroup direction="vertical">
              <ResizablePanel
                defaultSize={100 / 2}
                id="3x3-grid-right-top-left"
                order={8}
              >
                <Console />
              </ResizablePanel>
              <ResizableHandle className="my-2 h-2" />
              <ResizablePanel
                defaultSize={100 / 2}
                id="3x3-grid-right-bottom-left"
                order={9}
              >
                <Tests />
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </>
      );
    }
  };

  return (
    <ResizablePanelGroup
      autoSaveId={"code-playground-layout"}
      direction="horizontal"
    >
      {renderChildrenPanels()}
    </ResizablePanelGroup>
  );
};
