// import { Terminal } from "lucide-react";
// import { useParams } from "next/navigation";

// import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
// import {
//   ResizableHandle,
//   ResizablePanel,
//   ResizablePanelGroup,
// } from "@/components/ui/resizable";
// import { TopicHandle } from "@/lib/types";

// import { useLayout } from "./LayoutContext";
// import CodeEditor from "./Panels/CodeEditor";
// import Console from "./Panels/Console";
// import ConsoleFeed from "./Panels/ConsoleFeed";
// import Custom from "./Panels/Custom";
// import FileExplorer from "./Panels/FileExplorer";
// import Preview from "./Panels/Preview";
// import Tests from "./Panels/Tests";

// type ResizablePlaygroundProps = {};

// export const ResizablePlayground = ({}: ResizablePlaygroundProps) => {
//   const { topic, challenge } = useParams<{
//     topic: TopicHandle;
//     challenge: string;
//   }>();
//   const { layout } = useLayout();

//   const showPreview = ["react", "html", "css", "typescript"].includes(topic);

//   return (
//     <ResizablePanelGroup direction="horizontal">
//       <ResizablePanelGroup
//         direction="vertical"
//         className={layout === "mobile" ? "flex size-full flex-col" : "hidden"}
//       >
//         <ResizablePanel defaultSize={85} id="1-columns-top" order={1}>
//           <Custom defaultTabs={["Description", "Solutions", "Saved code"]} />
//         </ResizablePanel>
//         <ResizableHandle className="w-2" />
//         <ResizablePanel defaultSize={15} id="2-columns-bottom" order={2}>
//           <Alert className="mt-4" variant={"info"}>
//             <Terminal className="h-4 w-4" />
//             <AlertTitle>Please note:</AlertTitle>
//             <AlertDescription>
//               Coding is not supported on mobile screens. Try this page on a
//               wider screen size.
//             </AlertDescription>
//           </Alert>
//         </ResizablePanel>
//       </ResizablePanelGroup>

//       <ResizablePanelGroup
//         direction="horizontal"
//         className={layout === "2-columns" ? "flex size-full" : "hidden"}
//       >
//         <ResizablePanel defaultSize={50} id="2-columns-left" order={1}>
//           <Custom defaultTabs={["Description", "Solutions", "Saved code"]} />
//         </ResizablePanel>
//         <ResizableHandle className="w-2" />
//         <ResizablePanel defaultSize={50} id="2-columns-right" order={2}>
//           <CodeEditor />
//         </ResizablePanel>
//       </ResizablePanelGroup>

//       <ResizablePanelGroup
//         direction="horizontal"
//         className={layout === "3-columns" ? "flex size-full" : "hidden"}
//       >
//         <ResizablePanel
//           defaultSize={10}
//           id="3-columns-left"
//           order={3}
//           minSize={10}
//         >
//           <FileExplorer />
//         </ResizablePanel>
//         <ResizableHandle className="w-2" />
//         <ResizablePanel defaultSize={50} id="3-columns-middle" order={4}>
//           <CodeEditor />
//         </ResizablePanel>
//         <ResizableHandle className="w-2" />
//         <ResizablePanel defaultSize={40} id="3-columns-right-1" order={5}>
//           {showPreview ? <Preview /> : <Console />}
//         </ResizablePanel>
//       </ResizablePanelGroup>

//       <ResizablePanelGroup
//         direction="horizontal"
//         className={layout === "2x2-grid" ? "flex size-full" : "hidden"}
//       >
//         <ResizablePanel defaultSize={100 / 2} id="2x2-grid-left" order={1}>
//           <ResizablePanelGroup direction="vertical">
//             <ResizablePanel
//               defaultSize={100 / 2}
//               id="2x2-grid-left-top"
//               order={2}
//             >
//               <Custom
//                 defaultTabs={["Description", "Solutions", "Saved code"]}
//               />
//             </ResizablePanel>
//             <ResizableHandle className="my-1 h-2" />
//             <ResizablePanel
//               defaultSize={100 / 2}
//               id="2x2-grid-left-bottom"
//               order={3}
//             >
//               <CodeEditor />
//             </ResizablePanel>
//           </ResizablePanelGroup>
//         </ResizablePanel>
//         <ResizableHandle className="w-2" />
//         <ResizablePanel defaultSize={100 / 2} id="2x2-grid-right" order={4}>
//           <ResizablePanelGroup direction="vertical">
//             <ResizablePanel
//               defaultSize={100 / 2}
//               id="2x2-grid-right-top-1"
//               order={5}
//             >
//               {showPreview ? <Preview /> : <Tests />}
//             </ResizablePanel>
//             <ResizableHandle className="my-1 h-2" />
//             <ResizablePanel
//               defaultSize={100 / 2}
//               id="2x2-grid-right-bottom-left"
//               order={6}
//             >
//               <ConsoleFeed />
//             </ResizablePanel>
//           </ResizablePanelGroup>
//         </ResizablePanel>
//       </ResizablePanelGroup>

//       <ResizablePanelGroup
//         direction="horizontal"
//         className={layout === "2x1x2-grid" ? "flex size-full" : "hidden"}
//       >
//         <ResizablePanel defaultSize={100 / 3} id="2x1x2-grid-left" order={1}>
//           <ResizablePanelGroup direction="vertical">
//             <ResizablePanel
//               defaultSize={100 / 2}
//               id="2x1x2-grid-left-top-left"
//               order={2}
//             >
//               <Custom
//                 defaultTabs={["Description", "Solutions", "Saved code"]}
//               />
//             </ResizablePanel>
//             <ResizableHandle className="my-1 h-2" />
//             <ResizablePanel
//               defaultSize={100 / 2}
//               id="2x1x2-grid-left-bottom-left"
//               order={3}
//             >
//               <Tests />
//             </ResizablePanel>
//           </ResizablePanelGroup>
//         </ResizablePanel>
//         <ResizableHandle className="w-2" />
//         <ResizablePanel defaultSize={100 / 3} id="2x1x2-grid-middle" order={4}>
//           <CodeEditor />
//         </ResizablePanel>
//         <ResizableHandle className="w-2" />
//         <ResizablePanel defaultSize={100 / 3} id="2x1x2-grid-right" order={7}>
//           <ResizablePanelGroup direction="vertical">
//             <ResizablePanel
//               defaultSize={100 / 2}
//               id="2x1x2-grid-right-top-left-1"
//               order={8}
//             >
//               {showPreview ? (
//                 <Preview />
//               ) : (
//                 <Custom defaultTabs={["Notes", "Whiteboard"]} />
//               )}
//             </ResizablePanel>
//             <ResizableHandle className="my-1 h-2" />
//             <ResizablePanel
//               defaultSize={100 / 2}
//               id="2x1x2-grid-right-bottom-left"
//               order={9}
//             >
//               <ConsoleFeed />
//             </ResizablePanel>
//           </ResizablePanelGroup>
//         </ResizablePanel>
//       </ResizablePanelGroup>
//     </ResizablePanelGroup>
//   );
// };
