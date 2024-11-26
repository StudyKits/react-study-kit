// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import LimitedCounter from './LimitedCounter';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-teal-200">
      <LimitedCounter />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import LimitedCounter from './LimitedCounter';

describe('LimitedCounter Component', () => {
  test('enforces a maximum limit for the counter', () => {
    render(<LimitedCounter />);
    const incrementButton = screen.getByText(/Increment/);
    const decrementButton = screen.getByText(/Decrement/);
    const resetButton = screen.getByText(/Reset/);
    const countDisplay = screen.getByText(/Count:/);

    // Increment up to the limit
    for (let i = 0; i < 6; i++) {
      fireEvent.click(incrementButton);
    }
    expect(countDisplay).toHaveTextContent('Count: 5');

    // Decrement and reset
    fireEvent.click(decrementButton);
    expect(countDisplay).toHaveTextContent('Count: 4');

    fireEvent.click(resetButton);
    expect(countDisplay).toHaveTextContent('Count: 0');
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const LimitedCounter = () => {
  const MAX_LIMIT = 5;
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount((prevCount) => Math.min(prevCount + 1, MAX_LIMIT));
  };

  const decrement = () => {
    setCount((prevCount) => Math.max(prevCount - 1, 0));
  };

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

export default LimitedCounter;
`;

const starterCode = `import React, { useState } from 'react';

// LimitedCounter Component
const LimitedCounter = () => {
  const MAX_LIMIT = 5; // The maximum value for the counter
  const [count, setCount] = useState(0);

  const increment = () => {
    // TODO: Implement logic to increment without exceeding MAX_LIMIT
  };

  const decrement = () => {
    // TODO: Implement logic to decrement without going below 0
  };

  const reset = () => {
    // TODO: Reset the count to 0
  };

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

export default LimitedCounter;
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
          Learn how to enforce maximum and minimum limits on state variables
          using the <code>useState</code> hook. Update the{" "}
          <strong>LimitedCounter</strong> component to ensure the counter does
          not exceed the maximum limit of 5.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Limiting user input in forms (e.g., ratings).</li>
          <li>
            • Managing constraints in games or utilities (e.g., inventory
            slots).
          </li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>LimitedCounter</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>Increment the counter without exceeding the maximum value.</li>
          <li>Decrement the counter without going below zero.</li>
          <li>Reset the counter to zero.</li>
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
            <code className="px-1 py-0.5 text-sm">Conditional Updates</code>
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
          Managing state constraints, like maximum and minimum values, requires
          conditional updates. Let’s break down how{" "}
          <strong>LimitedCounter</strong> achieves this.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Setting Up State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useState</code> to track the counter value, and define a
          constant for the maximum limit:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const MAX_LIMIT = 5;
const [count, setCount] = useState(0);`}</code>
        </div>

        <h4 className="font-medium">2️⃣ Conditional Increment and Decrement</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>Math.min</code> and <code>Math.max</code> to enforce limits:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const increment = () => setCount((prev) => Math.min(prev + 1, MAX_LIMIT));
const decrement = () => setCount((prev) => Math.max(prev - 1, 0));`}</code>
        </div>

        <h4 className="font-medium">3️⃣ Resetting the Counter</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Reset the counter to its initial value:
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
            Define constants for limits to keep your code maintainable.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Consider edge cases, like resetting after reaching the maximum.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to enforce limits, leading to unexpected behavior.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Not resetting state correctly when needed.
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
    "/LimitedCounter.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/LimitedCounter.js"],
    activeFile: "/LimitedCounter.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
