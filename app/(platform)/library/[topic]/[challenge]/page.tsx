"use client";

import { AdvancedPlayground } from "./AdvancedPlayground";
import Footer from "./Footer";
import { LayoutProvider } from "./LayoutContext";
import SandpackProviderWrapper from "./SandpackProviderWrapper";

export default function Playground() {
  return (
    <LayoutProvider>
      <SandpackProviderWrapper>
        <div className="flex size-full flex-col gap-2 p-2">
          {/* <Header /> */}
          {/* <ResizablePlayground /> */}
          <AdvancedPlayground />
          <Footer />
        </div>
      </SandpackProviderWrapper>
    </LayoutProvider>
  );
}
