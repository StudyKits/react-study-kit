"use client";

import Footer from "./Footer";
import Header from "./Header";
import { LayoutProvider } from "./LayoutContext";
import { ResizablePlayground } from "./ResizablePlayground";
import SandpackProviderWrapper from "./SandpackProviderWrapper";

export default function Playground() {
  return (
    <>
      <LayoutProvider>
        <SandpackProviderWrapper>
          <div className="flex h-screen w-full flex-col gap-4 p-4">
            <Header />
            <ResizablePlayground />
            <Footer />
          </div>
        </SandpackProviderWrapper>
      </LayoutProvider>
    </>
  );
}
