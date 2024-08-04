import React from "react";

import { SandpackLayout, SandpackProvider } from "@codesandbox/sandpack-react";

interface SandpackProviderWrapperProps {
  children: React.ReactNode;
  config: any;
}

const sandpackClassnameOverrides = {
  "sp-code-editor": "!bg-secondary h-full",
  "sp-wrapper": "!h-auto sm:!h-100vh",
  "sp-layout": "!bg-inherit !border-none size-full",
  "sp-navigator": "!h-10 !border-b-green",
  "sp-input": "!h-6 !rounded",
};

const SandpackProviderWrapper = ({
  children,
  config,
}: SandpackProviderWrapperProps) => {
  return (
    <SandpackProvider
      customSetup={config.customSetup}
      files={config.files}
      template={config.template}
      theme="auto"
      options={{
        autoReload: true,
        ...config.options,
        classes: {
          ...sandpackClassnameOverrides,
          ...config.options?.classes,
        },
      }}
      spellCheck
    >
      <SandpackLayout>{children}</SandpackLayout>
    </SandpackProvider>
  );
};

export default SandpackProviderWrapper;
