import { SandpackConsole } from "@codesandbox/sandpack-react";

import { Card } from "@/components/ui/card";

interface ConsoleProps {}

const Console = ({}: ConsoleProps) => {
  return (
    <Card className="flex h-full items-center justify-center rounded-none border-none bg-card">
      <SandpackConsole
        className="h-full w-full"
        showHeader={true}
        showSyntaxError={true}
        showResetConsoleButton={true}
        showRestartButton={true}
      />
    </Card>
  );
};

export default Console;
