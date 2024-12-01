// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import PersistCounter from './persist-counter';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-blue-200">
      <h1 className="text-2xl font-bold mb-4">Persist Counter</h1>
      <PersistCounter />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import PersistCounter from './persist-counter';

describe('PersistCounter Component', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('increments the counter and persists state', () => {
    render(<PersistCounter />);
    const incrementButton = screen.getByText(/Increment/i);
    fireEvent.click(incrementButton);
    expect(screen.getByText(/Current Count: 1/)).toBeInTheDocument();
    expect(localStorage.getItem('counter')).toBe('1');
  });

  test('loads the counter value from localStorage', () => {
    localStorage.setItem('counter', '5');
    render(<PersistCounter />);
    expect(screen.getByText(/Current Count: 5/)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState, useEffect } from 'react';

const PersistCounter = () => {
  const [count, setCount] = useState(() => {
    const savedCount = localStorage.getItem('counter');
    return savedCount ? parseInt(savedCount, 10) : 0;
  });

  useEffect(() => {
    localStorage.setItem('counter', count);
  }, [count]);

  const increment = () => setCount((prevCount) => prevCount + 1);

  const reset = () => setCount(0);

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-sm text-center">
      <h2 className="text-lg font-semibold mb-4">Current Count: {count}</h2>
      <button
        onClick={increment}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus:outline-none mr-2"
      >
        Increment
      </button>
      <button
        onClick={reset}
        className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 focus:outline-none"
      >
        Reset
      </button>
    </div>
  );
};

export default PersistCounter;
`;

const starterCode = `import React, { useState, useEffect } from 'react';

const PersistCounter = () => {
  const [count, setCount] = useState(() => {
    // TODO: Load the counter value from localStorage or initialize to 0
  });

  useEffect(() => {
    // TODO: Save the counter value to localStorage whenever it changes
  }, [count]);

  const increment = () => {
    // TODO: Increment the counter value
  };

  const reset = () => {
    // TODO: Reset the counter to 0
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-sm text-center">
      <h2 className="text-lg font-semibold mb-4">Current Count: {count}</h2>
      <button
        onClick={increment}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus:outline-none mr-2"
      >
        Increment
      </button>
      <button
        onClick={reset}
        className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 focus:outline-none"
      >
        Reset
      </button>
    </div>
  );
};

export default PersistCounter;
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
          Learn to persist state using <code>localStorage</code>. Build a
          counter that retains its value even after a page refresh.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Building apps with persistent user preferences.</li>
          <li>• Saving progress in single-page applications.</li>
          <li>• Understanding how to work with browser storage APIs.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a counter component that uses <code>useState</code> for
          managing state and <code>localStorage</code> for persistence.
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
              useEffect
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              localStorage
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
          Learn how to manage state with <code>useState</code> and persist it
          using
          <code>localStorage</code>. This approach ensures that the counter
          value remains even after refreshing the page.
        </p>
      </div>

      {/* Step Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Initialize State with localStorage</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useState</code> to initialize the counter value from{" "}
          <code>localStorage</code>. Provide a fallback value of <code>0</code>{" "}
          if no data exists in localStorage.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Save State to localStorage</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useEffect</code> to save the counter value to{" "}
          <code>localStorage</code>
          whenever it changes.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">3️⃣ Create Increment and Reset Functions</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Add functions to increment the counter and reset it to <code>0</code>.
          Ensure that both operations update localStorage automatically.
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
          <li>
            • Forgetting to use <code>useEffect</code> to save changes to
            localStorage.
          </li>
          <li>
            • Not parsing localStorage values correctly, leading to type errors.
          </li>
          <li>
            • Forgetting to provide a fallback value for the counter state.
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
    "/persist-counter.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/persist-counter.js"],
    activeFile: "/persist-counter.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
