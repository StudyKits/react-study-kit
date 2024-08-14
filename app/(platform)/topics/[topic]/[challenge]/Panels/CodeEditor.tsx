import { memo } from "react";

import { SandpackCodeEditor, useSandpack } from "@codesandbox/sandpack-react";
import { Check, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { usePrettier } from "@/lib/hooks/useIsPrettier";
import { cn } from "@/lib/utils";

interface CodeEditorProps {}

const CodeEditor = ({}: CodeEditorProps) => {
  const { sandpack } = useSandpack();
  const { setActiveFile, activeFile, files, visibleFiles } = sandpack;
  const { error, success, prettifyCode } = usePrettier();

  return (
    <Card className="flex size-full flex-col rounded-lg">
      <div className="flex justify-between space-x-2 border-b-2">
        <div className="flex overflow-auto">
          {Object.keys(files)
            .filter((file) => {
              const isHidden = files[file].hidden;
              const isVisible = visibleFiles.includes(file);
              return !isHidden && isVisible;
            })
            .map((file) => (
              <div key={file} className="relative">
                <Button
                  onClick={() => setActiveFile(file)}
                  variant="ghost"
                  className={cn(
                    "relative",
                    activeFile === file ? "text-primary" : "",
                  )}
                >
                  {file.replace("/", "")}
                </Button>
              </div>
            ))}
        </div>
        <Button
          variant="secondary"
          className={cn(
            "flex gap-1 bg-inherit text-xs",
            error && "text-destructive",
            success && "text-primary",
          )}
          onClick={prettifyCode}
        >
          {error ? <TriangleAlert size={12} /> : <Check size={12} />}
          Prettier
        </Button>
      </div>
      <SandpackCodeEditor
        className="h-full w-full"
        extensions={[]}
        extensionsKeymap={[]}
        showTabs={false}
        showLineNumbers={true}
        showInlineErrors={true}
        showRunButton={true}
        wrapContent={true}
      />
    </Card>
  );
};

export default memo(CodeEditor);
