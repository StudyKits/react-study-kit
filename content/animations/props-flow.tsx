import React from "react";

const propsFlowAnimation = `
@keyframes propsFlow {
  0% { transform: translateX(-100%); opacity: 0; }
  50% { transform: translateX(0); opacity: 1; }
  100% { transform: translateX(100%); opacity: 0; }
}

.flow-item {
  animation: propsFlow 3s infinite;
  animation-delay: var(--delay);
}
`;

const colors = {
  parent: {
    bg: "#dbeafe",
    text: "#2563eb",
  },
  child: {
    bg: "#dcfce7",
    text: "#16a34a",
  },
} as const;

type ColorKey = keyof typeof colors;

export const PropsFlow = () => {
  return (
    <div className="space-y-3">
      <style>{propsFlowAnimation}</style>
      <h4 className="font-medium">🔄 How Props Flow</h4>

      <div className="rounded-lg border border-gray-200 p-6">
        <div className="relative flex h-24 items-center justify-center overflow-hidden">
          {/* Flow Items */}
          <div className="absolute flex w-full justify-between px-4">
            {[
              {
                text: "Parent Component",
                delay: "0s",
                color: "parent" as ColorKey,
              },
              {
                text: "Props Passed",
                delay: "0.5s",
                color: "child" as ColorKey,
              },
              {
                text: "Child Component",
                delay: "1s",
                color: "parent" as ColorKey,
              },
            ].map((step, index) => (
              <div
                key={index}
                className="flow-item flex flex-col items-center"
                style={
                  {
                    "--delay": step.delay,
                    color: colors[step.color].text,
                  } as React.CSSProperties
                }
              >
                <div
                  className="mb-2 flex h-12 w-12 items-center justify-center rounded-full border-2"
                  style={{
                    backgroundColor: colors[step.color].bg,
                    borderColor: colors[step.color].text,
                  }}
                >
                  {index + 1}
                </div>
                <span className="text-sm font-medium">{step.text}</span>
              </div>
            ))}
          </div>

          {/* Connecting Line */}
          <div className="absolute h-0.5 w-full bg-gradient-to-r from-blue-500 to-green-500" />
        </div>

        {/* Explanation */}
        <div className="mt-6 rounded-md p-4">
          <p className="text-sm">
            Props flow in one direction: from the parent component to the child.
            The parent passes data (props), and the child uses it to render
            dynamic content.
          </p>
        </div>
      </div>
    </div>
  );
};
