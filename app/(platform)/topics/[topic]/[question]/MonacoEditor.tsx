import { useClerk } from "@clerk/nextjs";
import {
  FileTabs,
  SandpackStack,
  useActiveCode,
  useSandpack,
} from "@codesandbox/sandpack-react";
import Editor from "@monaco-editor/react";

export default function MonacoEditor() {
  const clerk = useClerk(); //Workaround, need to wait for Clerk to load due to "Clerk fails to load" error
  const { code, updateCode } = useActiveCode();
  const { sandpack } = useSandpack();

  return (
    <SandpackStack className="size-full">
      <FileTabs />
      <div className="flex-1 bg-inherit">
        {clerk.loaded && (
          <Editor
            width="100%"
            height="100%"
            language="javascript"
            theme="vs-dark"
            key={sandpack.activeFile}
            defaultValue={code}
            onChange={(value) => updateCode(value || "")}
            options={{ minimap: { enabled: false } }}
          />
        )}
      </div>
    </SandpackStack>
  );
}
