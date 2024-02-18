"use client";

import { useEffect, useState } from "react";

export default function Whiteboard() {
  const [Excalidraw, setExcalidraw] = useState(null);

  useEffect(() => {
    import("@excalidraw/excalidraw").then((comp) =>
      setExcalidraw(comp.Excalidraw),
    );
  }, []);

  const UIOptions = { clearCanvas: true };

  return (
    <>
      {Excalidraw ? (
        <Excalidraw theme={"dark"} UIOptions={UIOptions} />
      ) : (
        <div className="flex min-h-full items-center justify-center text-lg">
          <div>Loading whiteboard ...</div>
        </div>
      )}
    </>
  );
}
