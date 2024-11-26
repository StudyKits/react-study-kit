// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import LightSwitch from './LightSwitch';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-yellow-200">
      <LightSwitch />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import LightSwitch from './LightSwitch';

describe('LightSwitch Component', () => {
  test('toggles between on and off states', () => {
    render(<LightSwitch />);
    const button = screen.getByText(/Turn On/);

    fireEvent.click(button);
    expect(screen.getByText(/The light is ON!/)).toBeInTheDocument();

    fireEvent.click(screen.getByText(/Turn Off/));
    expect(screen.getByText(/The light is OFF!/)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const LightSwitch = () => {
  const [isOn, setIsOn] = useState(false);

  const toggleLight = () => setIsOn(!isOn);

  return (
    <div className="p-6 bg-white rounded-lg shadow-md text-center border border-gray-300">
      <p className="text-xl font-bold text-gray-800">
        The light is {isOn ? 'ON' : 'OFF'}!
      </p>
      <button
        onClick={toggleLight}
        className={\`mt-4 px-4 py-2 rounded text-white \${isOn ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'}\`}
      >
        {isOn ? 'Turn Off' : 'Turn On'}
      </button>
    </div>
  );
};

export default LightSwitch;
`;

const starterCode = `import React, { useState } from 'react';

// LightSwitch Component
const LightSwitch = () => {
  // Step 1: Set up state to track the light's status (on/off)
  const [isOn, setIsOn] = useState(false);

  // TODO: Add a button to toggle the light's status
  return (
    <div className="p-6 bg-white rounded-lg shadow-md text-center border border-gray-300">
      {/* Display light status here */}
      {/* Add a button to toggle the light */}
    </div>
  );
};

export default LightSwitch;
`;

const tailwindCode = `module.exports = {
  content: [],
  theme: {
    extend: {},
  },
  plugins: [],
};
`;

// ============================================================================
// Components
// ============================================================================

export const Description = () => {
  return (
    <div className="space-y-8">
      {/* Quick Overview */}
      <div>
        <h3 className="mb-2 font-medium">📝 Description</h3>
        <p className="text-muted-foreground">
          Learn how to manage on/off states in React using the{" "}
          <code>useState</code> hook. Update the <strong>LightSwitch</strong>{" "}
          component to toggle between "ON" and "OFF" states dynamically.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Controlling interactive elements like toggles or switches.</li>
          <li>
            • Managing binary states in UI components (e.g., modals,
            notifications).
          </li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>LightSwitch</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Use <code>useState</code> to manage the light's "on" and "off"
            states.
          </li>
          <li>Render a message indicating the light's current state.</li>
          <li>Provide a button to toggle between states.</li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">useState</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Conditional Rendering</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/state-a-components-memory"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: State</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export const Solutions = () => {
  return (
    <div className="space-y-8">
      {/* Introduction */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Solution Walkthrough</h3>
        <p className="text-muted-foreground">
          Managing "on" and "off" states in React is simple with the{" "}
          <code>useState</code> hook. Let’s explore how{" "}
          <strong>LightSwitch</strong> implements this behavior.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Setting Up State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useState</code> to create a boolean state variable to track
          whether the light is "on" or "off":
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const [isOn, setIsOn] = useState(false);`}</code>
        </div>

        <h4 className="font-medium">2️⃣ Toggling the State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Write a function to toggle the state between "true" and "false":
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const toggleLight = () => setIsOn(!isOn);`}</code>
        </div>

        <h4 className="font-medium">3️⃣ Conditional Rendering</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use conditional rendering to display a message and style the button
          based on the current state:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`<p>The light is {isOn ? 'ON' : 'OFF'}!</p>`}</code>
        </div>
      </div>

      {/* Complete Solution */}
      <div className="space-y-3">
        <h4 className="font-medium">🎨 Complete Solution</h4>
        <div className="ml-4">
          <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-lg border p-4">
            <code className="text-sm">{solutionCode}</code>
          </pre>
        </div>
      </div>

      {/* Pro Tips */}
      <div className="space-y-3">
        <h4 className="font-medium">💡 Pro Tips</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Keep state names descriptive to make the code easier to understand.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Use CSS classes dynamically to style buttons based on state.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to initialize state properly.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Overcomplicating toggle logic when simple state updates suffice.
          </li>
        </ul>
      </div>
    </div>
  );
};

// ============================================================================
// Challenge Configuration
// ============================================================================

export const challengeConfiguration = {
  files: {
    "/App.test.js": { code: appTestCode, readOnly: true },
    "/App.js": { code: appCode, readOnly: true },
    "/LightSwitch.js": { code: starterCode, readOnly: false },
    "/tailwind-config.js": { code: tailwindCode, readOnly: true },
  },
  customSetup: {
    dependencies: {
      "@testing-library/jest-dom": "^6.0.0",
      "@testing-library/react": "^14.0.0",
      "@testing-library/user-event": "^14.0.0",
      react: "^18.2.0",
      "react-dom": "^18.2.0",
      "react-scripts": "latest",
      tailwindcss: "^3.3.0",
    },
  },
  options: {
    visibleFiles: ["/LightSwitch.js"],
    activeFile: "/LightSwitch.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
