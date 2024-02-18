"use client";

import { useEffect, useState } from "react";

export default function Whiteboard() {
  const [Excalidraw, setExcalidraw] = useState(null);

  useEffect(() => {
    import("@excalidraw/excalidraw").then((comp) =>
      setExcalidraw(comp.Excalidraw)
    );
  }, []);

  const UIOptions = { clearCanvas: true };

  return (
    <>
      {Excalidraw ? (
        <Excalidraw theme={"dark"} UIOptions={UIOptions} />
      ) : (
        <div className="text-lg flex min-h-full justify-center items-center">
          <div>Loading whiteboard ...</div>
        </div>
      )}
    </>
  );
}
