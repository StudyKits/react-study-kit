import { memo } from "react";

import { SandpackTests } from "@codesandbox/sandpack-react";

import { Card } from "@/components/ui/card";

interface TestsProps {}

const Tests = ({}: TestsProps) => {
  return (
    <Card className="flex h-full items-center justify-center rounded-none border-none bg-card">
      <SandpackTests
        className="h-full w-full bg-card"
        hideTestsAndSupressLogs={false}
        verbose={true}
        watchMode={false}
        id="RSK"
      />
    </Card>
  );
};

export default memo(Tests);
