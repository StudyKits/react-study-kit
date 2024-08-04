import { memo } from "react";

import { SandpackCodeEditor } from "@codesandbox/sandpack-react";

import { Card } from "@/components/ui/card";

interface CodeEditorProps {}

const CodeEditor = ({}: CodeEditorProps) => {
  return (
    <Card className="flex h-full items-center justify-center rounded-lg">
      <SandpackCodeEditor
        className="h-full w-full"
        extensions={[]}
        extensionsKeymap={[]}
        showTabs={true}
        showLineNumbers={true}
        showInlineErrors={true}
        showRunButton={false}
        wrapContent={true}
      />
    </Card>
  );
};

export default memo(CodeEditor);
