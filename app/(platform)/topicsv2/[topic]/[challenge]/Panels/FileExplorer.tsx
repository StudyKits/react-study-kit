import { memo } from "react";

import { SandpackFileExplorer } from "@codesandbox/sandpack-react";

import { Card } from "@/components/ui/card";

interface FileExplorerProps {}

const FileExplorer = ({}: FileExplorerProps) => {
  return (
    <Card className="flex h-full items-center justify-center rounded-lg">
      <SandpackFileExplorer className="h-full w-full" autoHiddenFiles />
    </Card>
  );
};

export default memo(FileExplorer);
