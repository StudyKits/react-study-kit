// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import ResetCounter from './ResetCounter';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-gray-200">
      <ResetCounter />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ResetCounter from './ResetCounter';

describe('ResetCounter Component', () => {
  test('increments, decrements, and resets the count correctly', () => {
    render(<ResetCounter />);
    const incrementButton = screen.getByText(/Increment/);
    const decrementButton = screen.getByText(/Decrement/);
    const resetButton = screen.getByText(/Reset/);
    const countDisplay = screen.getByText(/Count:/);

    fireEvent.click(incrementButton);
    expect(countDisplay).toHaveTextContent('Count: 1');

    fireEvent.click(decrementButton);
    expect(countDisplay).toHaveTextContent('Count: 0');

    fireEvent.click(incrementButton);
    fireEvent.click(resetButton);
    expect(countDisplay).toHaveTextContent('Count: 0');
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const ResetCounter = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount((prevCount) => Math.max(0, prevCount - 1));
  const reset = () => setCount(0);

  return (
    <div className="p-6 bg-white rounded-lg shadow-md text-center border border-gray-300">
      <h1 className="text-xl font-bold text-gray-800">Count: {count}</h1>
      <div className="flex justify-center mt-4 space-x-2">
        <button
          onClick={increment}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Increment
        </button>
        <button
          onClick={decrement}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Decrement
        </button>
        <button
          onClick={reset}
          className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default ResetCounter;
`;

const starterCode = `import React, { useState } from 'react';

// ResetCounter Component
const ResetCounter = () => {
  // Step 1: Set up state to track the count
  const [count, setCount] = useState(0);

  // TODO: Implement increment, decrement, and reset functions
  return (
    <div className="p-6 bg-white rounded-lg shadow-md text-center border border-gray-300">
      <h1 className="text-xl font-bold text-gray-800">Count: {count}</h1>
      <div className="flex justify-center mt-4 space-x-2">
        <button
          onClick={() => {}}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Increment
        </button>
        <button
          onClick={() => {}}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Decrement
        </button>
        <button
          onClick={() => {}}
          className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default ResetCounter;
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
          Learn how to reset a state variable in React using the{" "}
          <code>useState</code> hook. Update the <strong>ResetCounter</strong>{" "}
          component to include a "Reset" button that resets the count to zero.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Building counters with a reset feature.</li>
          <li>• Resetting form fields or other state variables.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>ResetCounter</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Use <code>useState</code> to track the count.
          </li>
          <li>Implement increment, decrement, and reset functions.</li>
          <li>Ensure the count does not go below zero.</li>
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
            <code className="px-1 py-0.5 text-sm">State Updates</code>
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
          Resetting state in React involves setting a state variable back to its
          initial value using the <code>useState</code> hook. Let’s break down
          how <strong>ResetCounter</strong> implements this feature.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Setting Up State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useState</code> to track the count value:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const [count, setCount] = useState(0);`}</code>
        </div>

        <h4 className="font-medium">2️⃣ Increment and Decrement Functions</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Write functions to increase or decrease the count, ensuring the count
          doesn't go below zero:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const increment = () => setCount(count + 1);
const decrement = () => setCount((prevCount) => Math.max(0, prevCount - 1));`}</code>
        </div>

        <h4 className="font-medium">3️⃣ Reset Function</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Add a reset function to set the count back to zero:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const reset = () => setCount(0);`}</code>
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
            Use <code>Math.max</code> to prevent negative values.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Ensure the reset button is accessible and clearly labeled.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to handle edge cases like negative values.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Overcomplicating the reset logic instead of setting it directly.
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
    "/ResetCounter.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/ResetCounter.js"],
    activeFile: "/ResetCounter.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
