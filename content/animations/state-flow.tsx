const stateFlowAnimation = `
@keyframes flowAnimation {
  0% { transform: translateX(-100%); opacity: 0; }
  10% { transform: translateX(0); opacity: 1; }
  90% { transform: translateX(0); opacity: 1; }
  100% { transform: translateX(100%); opacity: 0; }
}

.flow-item {
  animation: flowAnimation 3s infinite;
  animation-delay: var(--delay);
}
`;

const colors = {
  blue: {
    bg: "#dbeafe",
    border: "#3b82f6",
    text: "#2563eb",
  },
  purple: {
    bg: "#f3e8ff",
    border: "#a855f7",
    text: "#9333ea",
  },
  green: {
    bg: "#dcfce7",
    border: "#22c55e",
    text: "#16a34a",
  },
  orange: {
    bg: "#ffedd5",
    border: "#f97316",
    text: "#ea580c",
  },
  red: {
    bg: "#fee2e2",
    border: "#ef4444",
    text: "#dc2626",
  },
} as const;

type ColorKey = keyof typeof colors;

export const StateFlow = () => {
  return (
    <div className="space-y-3">
      <style>{stateFlowAnimation}</style>
      <h4 className="font-medium">🔄 How State Updates Work</h4>

      <div className="rounded-lg border border-gray-200 p-6">
        <div className="relative flex h-24 items-center justify-center overflow-hidden">
          {/* Flow Steps */}
          <div className="absolute flex w-full justify-between px-4">
            {[
              { text: "Click!", delay: "0s", color: "blue" as ColorKey },
              {
                text: "increment()",
                delay: "0.5s",
                color: "purple" as ColorKey,
              },
              { text: "setCount()", delay: "1s", color: "green" as ColorKey },
              { text: "Re-render", delay: "1.5s", color: "orange" as ColorKey },
              { text: "UI Update", delay: "2s", color: "red" as ColorKey },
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
                    borderColor: colors[step.color].border,
                  }}
                >
                  {index + 1}
                </div>
                <span className="text-sm font-medium">{step.text}</span>
              </div>
            ))}
          </div>

          {/* Connecting Lines */}
          <div className="absolute h-0.5 w-full bg-gradient-to-r from-blue-500 via-green-500 via-orange-500 via-purple-500 to-red-500" />
        </div>

        {/* Explanation */}
        <div className="mt-6 rounded-md p-4">
          <p className="text-sm">
            When you click a button, React triggers a series of steps:
          </p>
          <ol className="mt-2 space-y-1 text-sm">
            <li style={{ color: colors.blue.text }}>
              1. Button click event triggers your click handler
            </li>
            <li style={{ color: colors.purple.text }}>
              2. increment() function is called
            </li>
            <li style={{ color: colors.green.text }}>
              3. setCount() updates React&apos;s internal state
            </li>
            <li style={{ color: colors.orange.text }}>
              4. React schedules and performs a re-render
            </li>
            <li style={{ color: colors.red.text }}>
              5. The UI updates to show the new count
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
};
