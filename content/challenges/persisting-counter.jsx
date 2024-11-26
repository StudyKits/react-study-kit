// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import PersistingCounter from './PersistingCounter';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-100 to-gray-200">
      <PersistingCounter />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import PersistingCounter from './PersistingCounter';

describe('PersistingCounter Component', () => {
  test('persists counter state using localStorage', () => {
    render(<PersistingCounter />);
    const incrementButton = screen.getByText(/Increment/);
    const decrementButton = screen.getByText(/Decrement/);
    const resetButton = screen.getByText(/Reset/);
    const countDisplay = screen.getByText(/Count:/);

    fireEvent.click(incrementButton);
    expect(countDisplay).toHaveTextContent('Count: 1');

    fireEvent.click(decrementButton);
    expect(countDisplay).toHaveTextContent('Count: 0');

    fireEvent.click(resetButton);
    expect(countDisplay).toHaveTextContent('Count: 0');

    // Simulate a page reload
    fireEvent.click(incrementButton);
    expect(localStorage.getItem('counter')).toBe('1');
  });
});
`;

const solutionCode = `import React, { useState, useEffect } from 'react';

const PersistingCounter = () => {
  const [count, setCount] = useState(() => {
    // Retrieve the initial value from localStorage, defaulting to 0
    const savedCount = localStorage.getItem('counter');
    return savedCount ? parseInt(savedCount, 10) : 0;
  });

  useEffect(() => {
    // Save the count to localStorage whenever it changes
    localStorage.setItem('counter', count);
  }, [count]);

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

export default PersistingCounter;
`;

const starterCode = `import React, { useState, useEffect } from 'react';

// PersistingCounter Component
const PersistingCounter = () => {
  // TODO: Initialize state from localStorage with default value 0
  const [count, setCount] = useState(0);

  // TODO: Use useEffect to persist the count to localStorage whenever it changes

  const increment = () => {
    // TODO: Increment the count
  };

  const decrement = () => {
    // TODO: Decrement the count (ensure it doesn't go below 0)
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

export default PersistingCounter;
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
          Learn how to persist component state across page reloads using the{" "}
          <code>useEffect</code> hook and <code>localStorage</code>. Update the{" "}
          <strong>PersistingCounter</strong> component to save and retrieve the
          counter value dynamically.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Persisting form inputs during session reloads.</li>
          <li>• Retaining user preferences like theme or layout.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>PersistingCounter</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Initialize the counter value from <code>localStorage</code>.
          </li>
          <li>
            Save the counter value to <code>localStorage</code> whenever it
            changes.
          </li>
          <li>Provide increment, decrement, and reset functionalities.</li>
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
            <code className="px-1 py-0.5 text-sm">useEffect</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">localStorage</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/lifecycle-of-reactive-components"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Effects</span>
          </a>
          <a
            href="https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• MDN Docs: localStorage</span>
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
          Persisting state using <code>localStorage</code> ensures that state
          survives page reloads. Let’s break down how{" "}
          <strong>PersistingCounter</strong> achieves this.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Initialize State from localStorage</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the function form of <code>useState</code> to retrieve the initial
          value from <code>localStorage</code>:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const [count, setCount] = useState(() => {
  const savedCount = localStorage.getItem('counter');
  return savedCount ? parseInt(savedCount, 10) : 0;
});`}</code>
        </div>

        <h4 className="font-medium">2️⃣ Save State to localStorage</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useEffect</code> to update <code>localStorage</code>{" "}
          whenever the state changes:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`useEffect(() => {
  localStorage.setItem('counter', count);
}, [count]);`}</code>
        </div>

        <h4 className="font-medium">
          3️⃣ Implement Increment, Decrement, and Reset
        </h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Define functions to update the state based on user interactions:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const increment = () => setCount(count + 1);
const decrement = () => setCount((prevCount) => Math.max(0, prevCount - 1));
const reset = () => setCount(0);`}</code>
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
            Use a unique key in <code>localStorage</code> to avoid conflicts
            with other data.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Validate data retrieved from <code>localStorage</code> to avoid
            unexpected errors.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to synchronize state with <code>localStorage</code>.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Not handling cases where <code>localStorage</code> data is missing
            or corrupted.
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
    "/PersistingCounter.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/PersistingCounter.js"],
    activeFile: "/PersistingCounter.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
