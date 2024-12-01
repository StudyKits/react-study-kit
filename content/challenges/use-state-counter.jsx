// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import Counter from './use-state-counter';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-blue-200">
      <h1 className="text-2xl font-bold mb-4">Basic Counter</h1>
      <Counter />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Counter from './use-state-counter';

describe('Counter Component', () => {
  test('increments and decrements the counter value', () => {
    render(<Counter />);
    const incrementButton = screen.getByText(/Increment/i);
    const decrementButton = screen.getByText(/Decrement/i);
    const counterValue = screen.getByText(/Count: 0/i);

    fireEvent.click(incrementButton);
    expect(counterValue).toHaveTextContent('Count: 1');

    fireEvent.click(decrementButton);
    expect(counterValue).toHaveTextContent('Count: 0');
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);

  return (
    <div className="p-6 bg-white rounded shadow-md text-center">
      <h2 className="text-xl font-bold text-gray-700 mb-4">Count: {count}</h2>
      <div className="space-x-4">
        <button
          onClick={increment}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Increment
        </button>
        <button
          onClick={decrement}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Decrement
        </button>
      </div>
    </div>
  );
};

export default Counter;
`;

const starterCode = `import React, { useState } from 'react';

const Counter = () => {
  // TODO: Use useState to manage the counter state
  const [count, setCount] = useState(0);

  const increment = () => {
    // TODO: Increment the count state
  };

  const decrement = () => {
    // TODO: Decrement the count state
  };

  return (
    <div className="p-6 bg-white rounded shadow-md text-center">
      <h2 className="text-xl font-bold text-gray-700 mb-4">Count: {count}</h2>
      <div className="space-x-4">
        <button
          onClick={increment}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Increment
        </button>
        <button
          onClick={decrement}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Decrement
        </button>
      </div>
    </div>
  );
};

export default Counter;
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
          Learn how to manage state using the `useState` hook in React. Create a
          basic counter that increments and decrements a value.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Managing dynamic values like quantities in a shopping cart.</li>
          <li>• Building counters, toggles, or switches in applications.</li>
          <li>• Understanding the basics of state management in React.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a counter component that increments and decrements the
          displayed count when buttons are clicked.
        </p>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              useState
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              Event Handling
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              State Updates
            </code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/state-a-component"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Managing State</span>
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
          Learn to use the `useState` hook to manage and update state in a React
          component. This example shows how to implement a counter with
          increment and decrement functionality.
        </p>
      </div>

      {/* Step Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Initialize State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the `useState` hook to create a state variable for the counter.
          Set its initial value to `0`.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Update State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Create functions to increment and decrement the state using the
          `setState` updater function provided by `useState`.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">3️⃣ Attach Event Handlers</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the `onClick` event handler to call the increment and decrement
          functions when the buttons are clicked.
        </p>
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

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 list-disc text-muted-foreground">
          <li>• Forgetting to use `useState` for state management.</li>
          <li>• Updating state directly instead of using `setState`.</li>
          <li>• Not attaching event handlers to the buttons.</li>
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
    "/use-state-counter.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/use-state-counter.js"],
    activeFile: "/use-state-counter.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
