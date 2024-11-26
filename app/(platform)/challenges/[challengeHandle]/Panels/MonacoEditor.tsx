import { useEffect, useState } from "react";

import {
  FileTabs,
  SandpackStack,
  useActiveCode,
  useSandpack,
} from "@codesandbox/sandpack-react";
import MonacoEditorComponent from "@monaco-editor/react";
import { PlayIcon } from "lucide-react";
import { useParams } from "next/navigation";
import { useLocalStorage } from "usehooks-ts";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SandpackBundlerFiles } from "@/lib/types";

function MonacoEditor() {
  const { challengeHandle } = useParams<{
    challengeHandle: string;
  }>();
  const { code, updateCode } = useActiveCode();
  const { sandpack } = useSandpack();
  const [theme, setTheme] = useState("vs-dark");
  const [, setValue] = useLocalStorage<SandpackBundlerFiles>(
    `${challengeHandle}`,
    {},
  );

  useEffect(() => {
    setValue(sandpack.files);
  }, [sandpack.files, setValue]);

  const monacoOptions = {
    minimap: { enabled: false },
    automaticLayout: true,
    formatOnPaste: true,
    formatOnType: true,
    quickSuggestions: true,
  };

  const themes = [
    { value: "vs-dark", label: "VS Dark" },
    { value: "vs-light", label: "VS Light" },
    { value: "hc-black", label: "High Contrast Dark" },
    { value: "hc-light", label: "High Contrast Light" },
    { value: "github-dark", label: "GitHub Dark" },
    { value: "github-light", label: "GitHub Light" },
    { value: "monokai", label: "Monokai" },
    { value: "dracula", label: "Dracula" },
    { value: "nord", label: "Nord" },
    { value: "solarized-dark", label: "Solarized Dark" },
    { value: "solarized-light", label: "Solarized Light" },
  ];

  const beforeMount = (monaco: any) => {
    monaco.languages.typescript.typescriptDefaults.setCompilerOptions({
      jsx: monaco.languages.typescript.JsxEmit.React,
      jsxFactory: "React.createElement",
      reactNamespace: "React",
      allowNonTsExtensions: true,
      allowJs: true,
      target: monaco.languages.typescript.ScriptTarget.Latest,
    });

    monaco.editor.defineTheme("github-dark", {
      base: "vs-dark",
      inherit: true,
      rules: [],
      colors: {
        "editor.background": "#24292e",
        "editor.foreground": "#e1e4e8",
        "editor.lineHighlightBackground": "#2b3036",
        "editorLineNumber.foreground": "#6a737d",
        "editor.selectionBackground": "#444d56",
      },
    });

    monaco.editor.defineTheme("github-light", {
      base: "vs",
      inherit: true,
      rules: [],
      colors: {
        "editor.background": "#ffffff",
        "editor.foreground": "#24292e",
        "editor.lineHighlightBackground": "#f6f8fa",
        "editorLineNumber.foreground": "#1b1f23",
        "editor.selectionBackground": "#0366d625",
      },
    });

    monaco.editor.defineTheme("monokai", {
      base: "vs-dark",
      inherit: true,
      rules: [
        { token: "comment", foreground: "#88846f" },
        { token: "string", foreground: "#e6db74" },
        { token: "keyword", foreground: "#f92672" },
      ],
      colors: {
        "editor.background": "#272822",
        "editor.foreground": "#f8f8f2",
        "editor.lineHighlightBackground": "#3e3d32",
        "editor.selectionBackground": "#49483e",
      },
    });

    monaco.editor.defineTheme("dracula", {
      base: "vs-dark",
      inherit: true,
      rules: [
        { token: "comment", foreground: "#6272a4" },
        { token: "string", foreground: "#f1fa8c" },
        { token: "keyword", foreground: "#ff79c6" },
      ],
      colors: {
        "editor.background": "#282a36",
        "editor.foreground": "#f8f8f2",
        "editor.lineHighlightBackground": "#44475a",
        "editor.selectionBackground": "#44475a",
      },
    });

    monaco.editor.defineTheme("nord", {
      base: "vs-dark",
      inherit: true,
      rules: [],
      colors: {
        "editor.background": "#2e3440",
        "editor.foreground": "#d8dee9",
        "editor.lineHighlightBackground": "#3b4252",
        "editor.selectionBackground": "#434c5e",
      },
    });

    monaco.editor.defineTheme("solarized-dark", {
      base: "vs-dark",
      inherit: true,
      rules: [],
      colors: {
        "editor.background": "#002b36",
        "editor.foreground": "#839496",
        "editor.lineHighlightBackground": "#073642",
        "editor.selectionBackground": "#073642",
      },
    });

    monaco.editor.defineTheme("solarized-light", {
      base: "vs",
      inherit: true,
      rules: [],
      colors: {
        "editor.background": "#fdf6e3",
        "editor.foreground": "#657b83",
        "editor.lineHighlightBackground": "#eee8d5",
        "editor.selectionBackground": "#eee8d5",
      },
    });

    monaco.languages.typescript.typescriptDefaults.addExtraLib(
      `declare module "react" {
        export = React;
        export as namespace React;
        declare namespace React {
          export type ReactNode = React.ReactChild | React.ReactFragment | React.ReactPortal | boolean | null | undefined;
          export interface ReactElement<P = any, T extends string | JSXElementConstructor<any> = string | JSXElementConstructor<any>> {
            type: T;
            props: P;
            key: Key | null;
          }
          // Add other React types as needed
        }
      }`,
      "file:///node_modules/@types/react/index.d.ts",
    );
  };

  return (
    <SandpackStack style={{ height: "100%", margin: 0, position: "relative" }}>
      <div className="flex items-center justify-between bg-card">
        <div className="flex items-center gap-2 px-2">
          Files: <FileTabs className="text-xs" />
        </div>
        <div className="flex items-center gap-2">
          <Select value={theme} onValueChange={setTheme}>
            <SelectTrigger className="border-1 h-7 w-[180px]">
              <SelectValue placeholder="Select theme" />
            </SelectTrigger>
            <SelectContent>
              {themes.map((themeOption) => (
                <SelectItem key={themeOption.value} value={themeOption.value}>
                  {themeOption.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="relative flex-1">
        <MonacoEditorComponent
          width="100%"
          height="100%"
          language="javascript"
          theme={theme}
          key={sandpack.activeFile}
          value={code}
          onChange={(value) => updateCode(value || "", false)}
          options={monacoOptions}
          beforeMount={beforeMount}
        />

        <Button
          variant="default"
          size="sm"
          onClick={() => sandpack.runSandpack()}
          className="absolute bottom-6 right-6 z-[100]"
        >
          <PlayIcon className="mr-2 h-4 w-4" />
          Run
        </Button>
      </div>
    </SandpackStack>
  );
}

export default MonacoEditor;
