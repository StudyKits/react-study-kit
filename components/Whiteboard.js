"use client";

import { useEffect, useState } from "react";

import { useTheme } from "next-themes";

import { LoadingSpinner } from "@/components/ui/loading-spinner";

export default function Whiteboard() {
  const [Excalidraw, setExcalidraw] = useState(null);
  const [excalidrawAPI, setExcalidrawAPI] = useState(null);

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

  const currentTheme = useTheme().theme;

  return (
    <>
      {Excalidraw ? (
        <div className="size-full">
          <Excalidraw
            className="bg-primary"
            theme={currentTheme}
            UIOptions={UIOptions}
            excalidrawAPI={(api) => setExcalidrawAPI(api)}
            // renderTopRightUI={() => {
            //   return (
            //     <Button
            //       variant={"destructive"}
            //       onClick={handleClear}
            //       className="max-sm ml-4"
            //     >
            //       Clear
            //     </Button>
            //   );
            // }}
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
