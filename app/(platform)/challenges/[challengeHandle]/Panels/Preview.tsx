import { SandpackPreview } from "@codesandbox/sandpack-react";
import { Bug } from "lucide-react";

import { FeedbackDialog } from "@/components/FeedbackDialog";
import { Hint } from "@/components/Hint";
import { Card } from "@/components/ui/card";

interface PreviewProps {}

const Preview = ({}: PreviewProps) => {
  return (
    <Card className="flex size-full flex-col overflow-auto rounded-none border-none">
      <SandpackPreview
        actionsChildren={
          <FeedbackDialog>
            <div className="flex items-center gap-x-3 rounded-md text-sm font-semibold leading-6 hover:text-primary">
              <Hint description="Feedback" sideOffset={15}>
                <div>
                  <Bug className="cursor-pointer text-orange-500" />
                </div>
              </Hint>
            </div>
          </FeedbackDialog>
        }
        className="size-full"
        showOpenNewtab={true}
        showNavigator={true}
        showOpenInCodeSandbox={false}
        showRefreshButton={true}
      />
    </Card>
  );
};

export default Preview;
