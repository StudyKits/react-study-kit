"use client";

import { useMemo, useReducer } from "react";

import {
  AdvancedPlayground,
  createPresetLayout,
  EditorTheme,
  WorkspaceContext,
  workspaceReducer,
} from "./AdvancedPlayground";
import Footer from "./Footer";
import { LayoutProvider } from "./LayoutContext";
import SandpackProviderWrapper from "./SandpackProviderWrapper";

type WorkspaceState = {
  layout: ReturnType<typeof createPresetLayout>;
  tabContents: Map<any, any>;
  editorTheme: EditorTheme;
};

export default function Playground() {
  // Move the workspace state management here
  const initialState: WorkspaceState = {
    layout: createPresetLayout("2-column"),
    tabContents: new Map(),
    editorTheme: "vs-dark",
  };

  type Action = { type: string; payload?: any };

  const [state, dispatch] = useReducer(workspaceReducer, initialState);
  const contextValue = useMemo(() => ({ state, dispatch }), [state]);

  return (
    <LayoutProvider>
      <SandpackProviderWrapper>
        <WorkspaceContext.Provider value={contextValue}>
          <div className="flex size-full flex-col gap-2 p-1">
            <AdvancedPlayground />
            <Footer />
          </div>
        </WorkspaceContext.Provider>
      </SandpackProviderWrapper>
    </LayoutProvider>
  );
}
