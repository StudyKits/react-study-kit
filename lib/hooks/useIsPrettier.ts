import { useCallback, useEffect, useState } from "react";

import { useSandpack } from "@codesandbox/sandpack-react";
import { debounce } from "lodash";
import * as parserBabel from "prettier/parser-babel";
import * as parserHTML from "prettier/parser-html";
import * as parserSCSS from "prettier/parser-postcss";
import * as parserTS from "prettier/parser-typescript";
import * as prettierPluginEstree from "prettier/plugins/estree";
import * as prettier from "prettier/standalone";

// Hook to check if Prettier is supported
const useIsPrettier = (): { prettier: boolean } => {
  const [prettier, setPrettier] = useState(false);
  const { sandpack } = useSandpack();

  useEffect(() => {
    const activeFile = sandpack.files[sandpack.activeFile];
    if (!activeFile) return;

    const fileExtension = sandpack.activeFile.split(".").pop()?.toLowerCase();
    if (!fileExtension) return;

    const prettierExtensions = [
      "js",
      "ts",
      "jsx",
      "tsx",
      "scss",
      "css",
      "html",
    ];
    const isPrettierSupported = !(
      activeFile.readOnly || !prettierExtensions.includes(fileExtension)
    );

    setPrettier(isPrettierSupported);
  }, [sandpack.files, sandpack.activeFile]);

  return { prettier };
};

// Hook to handle Prettier formatting
const usePrettier = (): {
  error: boolean;
  success: boolean;
  prettifyCode: () => Promise<void>;
} => {
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);
  const { sandpack } = useSandpack();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key === "s") {
        event.preventDefault();
        prettifyCode();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [sandpack.files, sandpack.activeFile]);

  const debouncedUpdate = useCallback(
    debounce((code: string) => {
      sandpack.updateCurrentFile(code, false);
    }, 150),
    [sandpack.activeFile, sandpack.files],
  );

  const prettifyCode = async () => {
    const activeFile = sandpack.files[sandpack.activeFile];
    const currentCode = activeFile.code;

    try {
      const fileExtension = sandpack.activeFile.split(".").pop()?.toLowerCase();
      let formattedCode: string = currentCode;
      if (fileExtension === "scss" || fileExtension === "css") {
        formattedCode = await prettier.format(currentCode, {
          parser: "scss",
          plugins: [parserSCSS],
        });
      } else {
        formattedCode = await prettier.format(currentCode, {
          parser:
            fileExtension === "ts" || fileExtension === "tsx"
              ? "typescript"
              : "babel",
          plugins: [parserBabel, parserTS, parserHTML, prettierPluginEstree],
        });
      }

      setError(false);
      setSuccess(true);
      debouncedUpdate(formattedCode);
    } catch (error) {
      setError(true);
      console.error(error);
    } finally {
      setTimeout(() => {
        setSuccess(false);
      }, 500);
    }
  };

  return { error, success, prettifyCode };
};

export { useIsPrettier, usePrettier };
