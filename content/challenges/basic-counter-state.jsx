// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import Counter from './Counter';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-teal-200">
      <Counter />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Counter from './Counter';

describe('Counter Component', () => {
  test('increments and decrements the counter', () => {
    render(<Counter />);
    const incrementButton = screen.getByText(/Increment/);
    const decrementButton = screen.getByText(/Decrement/);
    const countDisplay = screen.getByText(/Count:/);

    fireEvent.click(incrementButton);
    expect(countDisplay).toHaveTextContent('Count: 1');

    fireEvent.click(decrementButton);
    expect(countDisplay).toHaveTextContent('Count: 0');
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);

  return (
    <div className="p-6 bg-white rounded-lg shadow-md text-center border border-gray-300">
      <h1 className="text-xl font-bold text-gray-800">Count: {count}</h1>
      <div className="flex justify-center mt-4 space-x-4">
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
      </div>
    </div>
  );
};

export default Counter;
`;

const starterCode = `import React, { useState } from 'react';

// Counter Component
const Counter = () => {
  // Step 1: Set up state to track the count
  const [count, setCount] = useState(0);

  // TODO: Add increment and decrement handlers
  return (
    <div className="p-6 bg-white rounded-lg shadow-md text-center border border-gray-300">
      <h1 className="text-xl font-bold text-gray-800">Count: {count}</h1>
      <div className="flex justify-center mt-4 space-x-4">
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
          Learn the basics of managing state in React using the{" "}
          <code>useState</code> hook. Update the <strong>Counter</strong>{" "}
          component to increment and decrement a count dynamically.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Managing state in interactive UI components.</li>
          <li>• Tracking user actions or data in forms.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>Counter</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Use <code>useState</code> to manage the count state.
          </li>
          <li>Create buttons to increment and decrement the count.</li>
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
            href="https://react.dev/reference/react/useState"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: useState</span>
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
          The <code>useState</code> hook allows components to track and update
          state. Let’s break down how <strong>Counter</strong> uses it to manage
          the count.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Using useState</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Declare a state variable and its updater using the{" "}
          <code>useState</code> hook:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const [count, setCount] = useState(0);`}</code>
        </div>

        <h4 className="font-medium">2️⃣ Incrementing and Decrementing</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the <code>setCount</code> function to update the state when
          buttons are clicked.
        </p>

        <h4 className="font-medium">3️⃣ Rendering State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Embed the state variable (<code>count</code>) in the JSX to display
          its value dynamically.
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

      {/* Pro Tips */}
      <div className="space-y-3">
        <h4 className="font-medium">💡 Pro Tips</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Initialize state with a meaningful default value.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Avoid directly modifying state variables; always use the updater
            function.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to re-render after a state update.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Using state improperly in function components.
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
    "/Counter.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/Counter.js", "/App.js"],
    activeFile: "/Counter.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
