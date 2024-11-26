import { ChallengeConfiguration } from "@/lib/types";

import { StateFlow } from "../../animations/state-flow";

// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import Counter from './Counter';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-blue-200">
      <Counter />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import "@testing-library/jest-dom";
import Counter from './Counter';

describe('Counter Component', () => {
  test('increments, decrements, and resets the count correctly', () => {
    render(<Counter />);

    const incrementButton = screen.getByText('Increment');
    const decrementButton = screen.getByText('Decrement');
    const resetButton = screen.getByText('Reset');
    const countDisplay = screen.getByText(/Count:/);

    // Check initial state
    expect(countDisplay).toHaveTextContent('Count: 0');

    // Increment the count
    fireEvent.click(incrementButton);
    expect(countDisplay).toHaveTextContent('Count: 1');

    // Decrement the count
    fireEvent.click(decrementButton);
    expect(countDisplay).toHaveTextContent('Count: 0');

    // Decrement should not go below 0
    fireEvent.click(decrementButton);
    expect(countDisplay).toHaveTextContent('Count: 0');

    // Increment and reset
    fireEvent.click(incrementButton);
    fireEvent.click(resetButton);
    expect(countDisplay).toHaveTextContent('Count: 0');
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

// Counter Component
const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount((prevCount) => Math.max(0, prevCount - 1));
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg w-80 text-center border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">React Counter</h2>
      <p className="text-lg text-gray-600 mb-6">
        Count: <span className="font-semibold text-gray-800">{count}</span>
      </p>
      <div className="space-y-3">
        <button
          onClick={increment}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition duration-300"
        >
          Increment
        </button>
        <button
          onClick={decrement}
          className="w-full bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition duration-300"
        >
          Decrement
        </button>
        <button
          onClick={reset}
          className="w-full bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition duration-300"
        >
          Reset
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
  // Step 1: Set up a state variable to track the count
  const [count, setCount] = useState(0);

  // Step 2: Implement the increment function to increase the count by 1
  const increment = () => {
    // TODO: Update the state to add 1 to the current count
  };

  // Step 3: Implement the decrement function to decrease the count by 1, but not below 0
  const decrement = () => {
    // TODO: Ensure the count doesn't go below 0
  };

  // Step 4: Implement the reset function to reset the count to 0
  const reset = () => {
    // TODO: Reset the state back to 0
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg w-80 text-center border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">React Counter</h2>
      <p className="text-lg text-gray-600 mb-6">
        Count: <span className="font-semibold text-gray-800">{count}</span>
      </p>
      <div className="space-y-3">
        <button
          onClick={increment}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition duration-300"
        >
          Increment
        </button>
        <button
          onClick={decrement}
          className="w-full bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition duration-300"
        >
          Decrement
        </button>
        <button
          onClick={reset}
          className="w-full bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition duration-300"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default Counter;
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = {
  content: [],
  theme: {
    extend: {},
  },
  plugins: [],
} satisfies Config

export default config;
`;

// ============================================================================
// Components
// ============================================================================

export const Description: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Quick Overview */}
      <div>
        <p className="text-muted-foreground">
          Build a reusable counter component – a fundamental building block
          found in many web applications, from shopping carts to social media
          interaction counters.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Shopping cart item quantity adjusters</li>
          <li>• Social media like/reaction counters</li>
          <li>• Form input quantity selectors</li>
          <li>• Game score trackers</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <div className="ml-6 space-y-2">
          <p className="mb-2 text-sm text-muted-foreground">
            Implement three essential counter operations:
          </p>
          <ul className="space-y-2">
            <li className="flex items-center gap-2">
              <span className="rounded bg-blue-100 px-2 py-0.5 font-mono text-sm text-blue-700">
                +
              </span>
              <span>Increment: Add one to the current value</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="rounded bg-red-100 px-2 py-0.5 font-mono text-sm text-red-700">
                -
              </span>
              <span>Decrement: Subtract one (minimum value: 0)</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="rounded bg-gray-100 px-2 py-0.5 font-mono text-sm text-gray-700">
                R
              </span>
              <span>Reset: Return to initial state</span>
            </li>
          </ul>
        </div>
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
              Event Handlers
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              State Updates
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              Conditional Logic
            </code>
          </div>
        </div>
      </div>

      {/* Resources Section */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/reference/react/useState"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React useState Hook Documentation</span>
          </a>
          <a
            href="https://react.dev/learn/responding-to-events"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Event Handling Guide</span>
          </a>
          <a
            href="https://react.dev/learn/state-a-components-memory"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• Understanding State in React</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export const Solutions: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Introduction */}
      <div>
        <h3 className="mb-4 text-2xl font-semibold">🎯 Solution Walkthrough</h3>
        <p className="text-muted-foreground">
          Let&apos;s break down how this counter works, piece by piece, in
          simple terms.
        </p>
      </div>

      {/* Visual State Flow */}
      <StateFlow />

      {/* State Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Understanding State</h4>
        <div className="ml-4 rounded-lg bg-blue-50 p-4">
          <pre className="text-sm">
            <code>{`const [count, setCount] = useState(0);`}</code>
          </pre>
          <p className="mt-2 text-sm text-muted-foreground">
            Think of this like a digital scoreboard. <code>count</code> is the
            current number we see, and <code>setCount</code> is our way to
            change that number. We start at 0 (that&apos;s what the{" "}
            <code>useState(0)</code> means).
          </p>
        </div>
      </div>

      {/* Button Functions */}
      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Button Actions</h4>
        <div className="space-y-4">
          <div className="ml-4 rounded-lg p-4">
            <pre className="text-sm">
              <code>{`const increment = () => {
  setCount(count + 1);
};`}</code>
            </pre>
            <p className="mt-2 text-sm text-muted-foreground">
              When you click the + button, this function adds 1 to whatever
              number is currently showing.
            </p>
          </div>

          <div className="ml-4 rounded-lg p-4">
            <pre className="text-sm">
              <code>{`const decrement = () => {
  setCount((prevCount) => Math.max(0, prevCount - 1));
};`}</code>
            </pre>
            <p className="mt-2 text-sm text-muted-foreground">
              The - button subtracts 1, but we use{" "}
              <code>Math.max(0, prevCount - 1)</code> to make sure we never go
              below zero. It&apos;s like having a safety net!
            </p>
          </div>

          <div className="ml-4 rounded-lg p-4">
            <pre className="text-sm">
              <code>{`const reset = () => {
  setCount(0);
};`}</code>
            </pre>
            <p className="mt-2 text-sm text-muted-foreground">
              The reset button is like hitting &ldquo;clear&rdquo; on a
              calculator - it puts everything back to zero.
            </p>
          </div>
        </div>
      </div>

      {/* Complete Solution */}
      <div className="space-y-3">
        <h4 className="font-medium">🎨 Complete Solution</h4>
        <div className="ml-4">
          <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-lg border bg-muted p-4">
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
            Using <code>prevCount</code> in decrement is safer than directly
            using count
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            The UI updates automatically when state changes - that&apos;s React
            magic!
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Tailwind classes make our buttons look nice without writing CSS
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Watch Out For</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Don&apos;t modify count directly (like count++). Always use
            setCount!
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Remember that state updates are asynchronous
          </li>
        </ul>
      </div>
    </div>
  );
};

// ============================================================================
// Challenge Configuration
// ============================================================================

export const challengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.test.tsx": { code: appTestCode, readOnly: true },
    "/App.tsx": { code: appCode, readOnly: true },
    "/Counter.tsx": { code: starterCode, readOnly: false },
    "/tailwind-config.ts": { code: tailwindCode, readOnly: true },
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
      typescript: "latest",
    },
  },
  options: {
    visibleFiles: ["/Counter.tsx"],
    activeFile: "/Counter.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};
