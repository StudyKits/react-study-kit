import { memo, useEffect, useState } from "react";

import { SandpackCodeEditor, useSandpack } from "@codesandbox/sandpack-react";
import { Check, TriangleAlert } from "lucide-react";
import { useParams } from "next/navigation";
import * as parserBabel from "prettier/parser-babel";
import * as parserHTML from "prettier/parser-html";
import * as parserSCSS from "prettier/parser-postcss";
import * as parserTS from "prettier/parser-typescript";
import * as prettierPluginEstree from "prettier/plugins/estree";
import * as prettier from "prettier/standalone";
import { useLocalStorage } from "usehooks-ts";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SandpackBundlerFiles, TopicHandle } from "@/lib/types";
import { cn } from "@/lib/utils";

interface CodeEditorProps {}

const CodeEditor = ({}: CodeEditorProps) => {
  const { topic, challengeHandle } = useParams<{
    topic: TopicHandle;
    challengeHandle: string;
  }>();
  const [prettierError, setPrettierError] = useState(false);
  const [prettierSuccess, setPrettierSuccess] = useState(false);
  const { sandpack } = useSandpack();
  const { setActiveFile, activeFile, files, visibleFiles, runSandpack } =
    sandpack;
  const [, setValue] = useLocalStorage<SandpackBundlerFiles>(
    `${topic}:${challengeHandle}`,
    {},
  );
  // Update local storage with latest files
  useEffect(() => {
    setValue(files);
  }, [files, setValue]);

  const handlePrettier = () => {
    const activeFile = sandpack.activeFile;
    const code = sandpack.files[activeFile].code;
    const ext = activeFile.split(".").pop();
    let plugins = [] as any[];
    let parser = "babel";

    if (ext === "js" || ext === "jsx") {
      plugins = [parserBabel, prettierPluginEstree];
    }

    if (ext === "ts" || ext === "tsx") {
      plugins = [parserTS, prettierPluginEstree];
      parser = "typescript";
    }

    if (ext === "html") {
      plugins = [parserHTML];
      parser = "html";
    }

    if (ext === "css") {
      parser = "scss";
      plugins = [parserSCSS];
    }

    prettier
      .format(code, {
        parser: parser,
        plugins: plugins,
      })
      .then((formatted) => {
        if (formatted) {
          sandpack.updateFile(activeFile, formatted);
          setPrettierSuccess(true);
        }
      })
      .catch(() => setPrettierError(true))
      .finally(() => {
        // reset prettier success for button status
        setTimeout(() => {
          setPrettierSuccess(false);
        }, 500);
      });
  };

  return (
    <Card className="flex size-full flex-col rounded-none border-none bg-card">
      <div className="flex justify-between space-x-2 border-b-2">
        <div className="flex overflow-x-auto">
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
            prettierError && "text-destructive",
            prettierSuccess && "text-primary",
          )}
          onClick={handlePrettier}
        >
          {prettierError ? <TriangleAlert size={12} /> : <Check size={12} />}
          Prettier
        </Button>
      </div>
      <div className="flex h-full overflow-auto">
        <SandpackCodeEditor
          className="size-full"
          extensions={[]}
          extensionsKeymap={[]}
          showTabs={false}
          showLineNumbers={true}
          showInlineErrors={true}
          showRunButton={true}
          wrapContent={false}
        />
      </div>
    </Card>
  );
};

export default memo(CodeEditor);
