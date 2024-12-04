// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import ControlledInput from './ControlledInput';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-yellow-100 to-orange-200">
      <ControlledInput />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ControlledInput from './ControlledInput';

describe('ControlledInput Component', () => {
  test('updates the input field dynamically', () => {
    render(<ControlledInput />);
    const inputField = screen.getByPlaceholderText(/Type your name/);
    const displayText = screen.getByText(/Hello,/);

    fireEvent.change(inputField, { target: { value: 'Alice' } });
    expect(displayText).toHaveTextContent('Hello, Alice!');
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const ControlledInput = () => {
  const [name, setName] = useState('');

  const handleChange = (event) => {
    setName(event.target.value);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md text-center border border-gray-300">
      <input
        type="text"
        placeholder="Type your name"
        value={name}
        onChange={handleChange}
        className="mb-4 px-4 py-2 border border-gray-300 rounded w-full"
      />
      <p className="text-gray-700 font-medium">Hello, {name || 'Stranger'}!</p>
    </div>
  );
};

export default ControlledInput;
`;

const starterCode = `import React, { useState } from 'react';

// ControlledInput Component
const ControlledInput = () => {
  // Step 1: Set up state to track the input value
  const [name, setName] = useState('');

  // TODO: Implement the onChange handler to update state with the input value
  return (
    <div className="p-6 bg-white rounded-lg shadow-md text-center border border-gray-300">
      <input
        type="text"
        placeholder="Type your name"
        value={name}
        onChange={() => {}}
        className="mb-4 px-4 py-2 border border-gray-300 rounded w-full"
      />
      <p className="text-gray-700 font-medium">Hello, {name || 'Stranger'}!</p>
    </div>
  );
};

export default ControlledInput;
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
          Learn how to manage and control an input field dynamically using the{" "}
          <code>useState</code> hook. Update the{" "}
          <strong>ControlledInput</strong> component to track the user’s name
          and display it in the greeting below.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Building controlled form elements.</li>
          <li>• Managing real-time user input in interactive applications.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>ControlledInput</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Use <code>useState</code> to track the input value.
          </li>
          <li>Display the user’s name dynamically in the greeting.</li>
          <li>Default to "Stranger" if the input is empty.</li>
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
            <code className="px-1 py-0.5 text-sm">Controlled Components</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Controlled Components</span>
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
          Controlled components in React allow you to manage the value of an
          input field through state. Let’s break down how{" "}
          <strong>ControlledInput</strong> achieves this.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Setting Up State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useState</code> to track the input value:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const [name, setName] = useState('');`}</code>
        </div>

        <h4 className="font-medium">2️⃣ Handling Input Changes</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use an <code>onChange</code> handler to update the state when the user
          types:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const handleChange = (event) => setName(event.target.value);`}</code>
        </div>

        <h4 className="font-medium">3️⃣ Dynamic Greeting</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the state variable to dynamically update the greeting below the
          input field:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`<p>Hello, {name || 'Stranger'}!</p>`}</code>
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
            Always provide a default value to avoid undefined states.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Validate user input if necessary (e.g., no special characters).
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to link the input value to the state variable.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Not updating the state properly in the <code>onChange</code>{" "}
            handler.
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
    "/ControlledInput.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/ControlledInput.js"],
    activeFile: "/ControlledInput.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
