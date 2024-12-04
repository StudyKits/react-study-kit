// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import TwoWayBinding from './TwoWayBinding';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-blue-200">
      <TwoWayBinding />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import TwoWayBinding from './TwoWayBinding';

describe('TwoWayBinding Component', () => {
  test('synchronizes input fields dynamically', () => {
    render(<TwoWayBinding />);
    const firstInput = screen.getByPlaceholderText(/Enter first value/);
    const secondInput = screen.getByPlaceholderText(/Enter second value/);

    fireEvent.change(firstInput, { target: { value: 'Hello' } });
    expect(secondInput.value).toBe('Hello');

    fireEvent.change(secondInput, { target: { value: 'World' } });
    expect(firstInput.value).toBe('World');
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const TwoWayBinding = () => {
  const [text, setText] = useState('');

  const handleChange = (event) => {
    setText(event.target.value);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md text-center border border-gray-300">
      <input
        type="text"
        placeholder="Enter first value"
        value={text}
        onChange={handleChange}
        className="mb-4 px-4 py-2 border border-gray-300 rounded w-full"
      />
      <input
        type="text"
        placeholder="Enter second value"
        value={text}
        onChange={handleChange}
        className="px-4 py-2 border border-gray-300 rounded w-full"
      />
    </div>
  );
};

export default TwoWayBinding;
`;

const starterCode = `import React, { useState } from 'react';

// TwoWayBinding Component
const TwoWayBinding = () => {
  // Step 1: Set up state to track the input value
  const [text, setText] = useState('');

  // TODO: Implement the onChange handler to update state with the input value
  return (
    <div className="p-6 bg-white rounded-lg shadow-md text-center border border-gray-300">
      <input
        type="text"
        placeholder="Enter first value"
        value={text}
        onChange={() => {}}
        className="mb-4 px-4 py-2 border border-gray-300 rounded w-full"
      />
      <input
        type="text"
        placeholder="Enter second value"
        value={text}
        onChange={() => {}}
        className="px-4 py-2 border border-gray-300 rounded w-full"
      />
    </div>
  );
};

export default TwoWayBinding;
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
          Learn how to synchronize two input fields dynamically using the{" "}
          <code>useState</code> hook. Update the <strong>TwoWayBinding</strong>{" "}
          component so that changing one input updates the other in real time.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Creating linked form fields (e.g., currency converters).</li>
          <li>• Synchronizing data between components.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>TwoWayBinding</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Use <code>useState</code> to manage the input value.
          </li>
          <li>
            Synchronize the two input fields so they always display the same
            value.
          </li>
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
            <code className="px-1 py-0.5 text-sm">Two-Way Data Binding</code>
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
          Two-way data binding allows multiple input fields to share the same
          state. Let’s break down how <strong>TwoWayBinding</strong> achieves
          this.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Setting Up State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useState</code> to track the shared input value:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const [text, setText] = useState('');`}</code>
        </div>

        <h4 className="font-medium">2️⃣ Handling Input Changes</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use an <code>onChange</code> handler to update the state when the user
          types:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const handleChange = (event) => setText(event.target.value);`}</code>
        </div>

        <h4 className="font-medium">3️⃣ Synchronizing Inputs</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Link both input fields to the same state variable to keep them in
          sync:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`<input value={text} onChange={handleChange} />`}</code>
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
            Ensure both inputs share the same state to keep them in sync.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Use a single handler to update the state for simplicity.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to use the same state for both inputs.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Overcomplicating the logic with separate state variables.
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
    "/TwoWayBinding.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/TwoWayBinding.js"],
    activeFile: "/TwoWayBinding.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
