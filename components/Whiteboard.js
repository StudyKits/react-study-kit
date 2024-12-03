"use client";

import { useEffect, useState } from "react";

import { useTheme } from "next-themes";

import { LoadingSpinner } from "@/components/ui/loading-spinner";

export default function Whiteboard() {
  const [Excalidraw, setExcalidraw] = useState(null);
  const [excalidrawAPI, setExcalidrawAPI] = useState(null);
  const { theme } = useTheme();

  useEffect(() => {
    import("@excalidraw/excalidraw").then((comp) =>
      setExcalidraw(comp.Excalidraw),
    );
  }, []);

  const UIOptions = { clearCanvas: true, SaveAsImage: true };

  const handleClear = () => {
    if (excalidrawAPI) {
      excalidrawAPI.resetScene();
    }
  };

  return (
    <>
      {Excalidraw ? (
        <div className="size-full">
          <Excalidraw
            className="bg-primary"
            UIOptions={UIOptions}
            excalidrawAPI={(api) => setExcalidrawAPI(api)}
            theme={theme === "dark" ? "dark" : "light"}
          />
        </div>
      ) : (
        <div className="flex h-screen flex-col items-center justify-center gap-y-2">
          <LoadingSpinner size={50} /> <div>Loading whiteboard</div>
        </div>
      )}
    </>
  );
}
