import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import ToggleSwitch from './ToggleSwitch';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-teal-100 to-green-200">
      <ToggleSwitch />
    </div>
  );
};

export default App;
`;

const starterCode = `import React, { useState } from 'react';

// Toggle Switch Component
const ToggleSwitch = () => {
  // Step 1: Set up a state variable to track if the switch is ON or OFF
  const [isOn, setIsOn] = useState(false);

  // Step 2: Create a function to toggle the state
  const toggle = () => {
    // TODO: Update the state to switch between ON and OFF
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg text-center w-64 border border-gray-200">
      <p className="text-lg font-semibold mb-4">
        The switch is currently{" "}
        <span className={isOn ? "text-green-600" : "text-red-600"}>
          {isOn ? "ON" : "OFF"}
        </span>
      </p>
      <button
        onClick={toggle}
        className={\`w-full py-2 px-4 rounded-lg text-white transition duration-300 \${isOn ? "bg-green-500 hover:bg-green-600" : "bg-gray-500 hover:bg-gray-600"}\`}
      >
        Toggle
      </button>
    </div>
  );
};

export default ToggleSwitch;
`;

const solutionCode = `import React, { useState } from 'react';

// Toggle Switch Component
const ToggleSwitch = () => {
  const [isOn, setIsOn] = useState(false);

  const toggle = () => {
    setIsOn(!isOn);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg text-center w-64 border border-gray-200">
      <p className="text-lg font-semibold mb-4">
        The switch is currently{" "}
        <span className={isOn ? "text-green-600" : "text-red-600"}>
          {isOn ? "ON" : "OFF"}
        </span>
      </p>
      <button
        onClick={toggle}
        className={\`w-full py-2 px-4 rounded-lg text-white transition duration-300 \${isOn ? "bg-green-500 hover:bg-green-600" : "bg-gray-500 hover:bg-gray-600"}\`}
      >
        Toggle
      </button>
    </div>
  );
};

export default ToggleSwitch;
`;

const testCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import "@testing-library/jest-dom";
import ToggleSwitch from './ToggleSwitch';

describe('ToggleSwitch Component', () => {
  test('toggles state correctly', () => {
    render(<ToggleSwitch />);

    const toggleButton = screen.getByText('Toggle');

    // Check initial state
    expect(screen.getByText(/The switch is currently OFF/)).toBeInTheDocument();

    // Toggle to ON
    fireEvent.click(toggleButton);
    expect(screen.getByText(/The switch is currently ON/)).toBeInTheDocument();

    // Toggle back to OFF
    fireEvent.click(toggleButton);
    expect(screen.getByText(/The switch is currently OFF/)).toBeInTheDocument();
  });
});
`;

const tailwindCode = `import type { Config } from 'tailwindcss';

const config = {
  content: [],
  theme: {
    extend: {},
  },
  plugins: [],
} satisfies Config;

export default config;
`;

export const Description: React.FC = () => {
  return (
    <div className="space-y-4">
      <p>
        Your mission is to create an interactive toggle switch component that
        updates its state and shows whether it&apos;s <strong>ON</strong> or{" "}
        <strong>OFF</strong>.
      </p>
      <p>Here&apos;s what you need to do:</p>
      <ul className="ml-6 list-disc">
        <li>
          🎚️ Use a button to toggle between <strong>ON</strong> and{" "}
          <strong>OFF</strong>.
        </li>
        <li>
          🎨 Update the button&apos;s color dynamically: green for{" "}
          <strong>ON</strong> and gray for <strong>OFF</strong>.
        </li>
        <li>📢 Display the current state above the button for clarity.</li>
      </ul>
      <details className="mt-4">
        <summary className="cursor-pointer">💡 Need a Hint?</summary>
        <ul className="ml-4 mt-2 list-inside list-disc">
          <li>
            Use <code className="rounded bg-gray-100 px-1">useState</code> to
            manage the <code>isOn</code> state.
          </li>
          <li>
            Dynamically update the button&apos;s color using a conditional
            className.
          </li>
          <li>Ensure the text updates based on the current state.</li>
        </ul>
      </details>
    </div>
  );
};

export const Solutions: React.FC = () => {
  return (
    <div className="space-y-4">
      <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight">
        🎯 Solution Time! 🛠️
      </h3>
      <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-lg border bg-muted p-4">
        <code className="font-mono text-sm">{solutionCode}</code>
      </pre>
    </div>
  );
};

export const challengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/ToggleSwitch.tsx": { code: starterCode, readOnly: false },
    "/App.test.tsx": { code: testCode, readOnly: true },
    "/tailwind-config.ts": { code: tailwindCode, readOnly: true },
  },
  customSetup: {
    dependencies: {
      react: "^18.2.0",
      "react-dom": "^18.2.0",
      "react-scripts": "latest",
      "@testing-library/react": "^14.0.0",
      "@testing-library/jest-dom": "^6.0.0",
      "@testing-library/user-event": "^14.0.0",
      tailwindcss: "^3.3.0",
      typescript: "latest",
    },
  },
  options: {
    visibleFiles: ["/ToggleSwitch.tsx"],
    activeFile: "/ToggleSwitch.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};
