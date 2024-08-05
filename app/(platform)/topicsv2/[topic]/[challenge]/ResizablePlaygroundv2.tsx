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
import Preview from "./Panels/Preview";
import Solutions from "./Panels/Solutions";

type ResizablePlaygroundProps = {};

export const ResizablePlaygroundv2 = ({}: ResizablePlaygroundProps) => {
  const { layout } = useLayout();

  return (
    <ResizablePanelGroup direction="horizontal">
      <div className="flex size-full">
        <div className={layout === "2-columns" ? "flex size-full" : "hidden"}>
          <ResizablePanel defaultSize={100 / 2} id="2-columns-left" order={1}>
            <Description />
          </ResizablePanel>
          <ResizableHandle className="mx-1 w-2" />
          <ResizablePanel defaultSize={100 / 2} id="2-columns-right" order={2}>
            <Solutions />
          </ResizablePanel>
        </div>

        <div className={layout === "3-columns" ? "flex size-full" : "hidden"}>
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
        </div>

        <div className={layout === "2x2-grid" ? "flex size-full" : "hidden"}>
          <ResizablePanel defaultSize={100 / 2} id="2x2-grid-left" order={1}>
            <ResizablePanelGroup direction="vertical">
              <ResizablePanel
                defaultSize={100 / 2}
                id="2x2-grid-left-top-left"
                order={2}
              >
                <Custom defaultTabs={["Description"]} />
              </ResizablePanel>
              <ResizableHandle className="my-2 h-2" />
              <ResizablePanel
                defaultSize={100 / 2}
                id="2x2-grid-left-bottom-left"
                order={3}
              >
                <CodeEditor />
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
                <Preview />
              </ResizablePanel>
              <ResizableHandle className="my-2 h-2" />
              <ResizablePanel
                defaultSize={100 / 2}
                id="2x2-grid-right-bottom-left"
                order={6}
              >
                <Console />
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </div>

        <div className={layout === "2x1x2-grid" ? "flex size-full" : "hidden"}>
          <ResizablePanel defaultSize={100 / 3} id="2x1x2-grid-left" order={1}>
            <ResizablePanelGroup direction="vertical">
              <ResizablePanel
                defaultSize={100 / 2}
                id="2x1x2-grid-left-top-left"
                order={2}
              >
                <Custom defaultTabs={["Description"]} />
              </ResizablePanel>
              <ResizableHandle className="my-2 h-2" />
              <ResizablePanel
                defaultSize={100 / 2}
                id="2x1x2-grid-left-bottom-left"
                order={3}
              >
                <Custom />
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
          <ResizableHandle className="mx-1 w-2" />
          <ResizablePanel
            defaultSize={100 / 3}
            id="2x1x2-grid-middle"
            order={4}
          >
            <CodeEditor />
          </ResizablePanel>
          <ResizableHandle className="mx-1 w-2" />
          <ResizablePanel defaultSize={100 / 3} id="2x1x2-grid-right" order={7}>
            <ResizablePanelGroup direction="vertical">
              <ResizablePanel
                defaultSize={100 / 2}
                id="2x1x2-grid-right-top-left"
                order={8}
              >
                <Preview />
              </ResizablePanel>
              <ResizableHandle className="my-2 h-2" />
              <ResizablePanel
                defaultSize={100 / 2}
                id="2x1x2-grid-right-bottom-left"
                order={9}
              >
                <Console />
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </div>
      </div>
    </ResizablePanelGroup>
  );
};
