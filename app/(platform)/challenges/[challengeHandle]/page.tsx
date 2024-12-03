"use client";

import { useMemo, useReducer } from "react";

import { useParams } from "next/dist/client/components/navigation";

import { PremiumModal } from "@/components/premium-modal";
import { challengesList } from "@/content/challenges/challengesList";
import { useIsSubscribed } from "@/lib/hooks/useIsSubscribed";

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
  const { challengeHandle } = useParams<{
    challengeHandle: string;
  }>();
  const { isSubscribed, isLoading } = useIsSubscribed();
  const challenge = challengesList.find((c) => c.handle === challengeHandle);
  const isPremiumChallenge = challenge?.accessLevel === "premium";
  const hasAccess = !isPremiumChallenge || isSubscribed;

  const initialState: WorkspaceState = {
    layout: createPresetLayout("2-column"),
    tabContents: new Map(),
    editorTheme: "vs-dark",
  };

  const [state, dispatch] = useReducer(workspaceReducer, initialState);
  const contextValue = useMemo(() => ({ state, dispatch }), [state]);

  if (isLoading) {
    return null;
  }

  return (
    <LayoutProvider>
      {hasAccess ? (
        <SandpackProviderWrapper>
          <WorkspaceContext.Provider value={contextValue}>
            <div className="flex size-full flex-col gap-4 p-2">
              <AdvancedPlayground />
              <Footer />
            </div>
          </WorkspaceContext.Provider>
        </SandpackProviderWrapper>
      ) : (
        <PremiumModal isOpen={true} challenge={challenge} />
      )}
    </LayoutProvider>
  );
}
