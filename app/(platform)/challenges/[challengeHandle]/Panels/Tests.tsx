import { memo, useState } from "react";

import { SandpackTests } from "@codesandbox/sandpack-react";
import { ExclamationTriangleIcon } from "@radix-ui/react-icons";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card } from "@/components/ui/card";

interface TestsProps {}

const Tests = ({}: TestsProps) => {
  const [showAlert, setShowAlert] = useState(true);

  return (
    <Card className="flex h-full flex-col items-center justify-center rounded-none border-none bg-card">
      {showAlert && (
        <Alert
          dismissible
          variant="info"
          className="m-2 w-[98%]"
          onDismiss={() => setShowAlert(false)}
        >
          <ExclamationTriangleIcon className="h-4 w-4" />
          <AlertTitle>Test Runner Issues</AlertTitle>
          <AlertDescription>
            We are currently experiencing some issues with the test runner.
            We&apos;re working to resolve this. In the meantime, you can try
            refreshing the page to see if the test runner loads successfully.
          </AlertDescription>
        </Alert>
      )}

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
