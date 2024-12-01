// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import DebouncedInput from './debounced-input';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-teal-200">
      <h1 className="text-2xl font-bold mb-4">Debounced Input</h1>
      <DebouncedInput />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import DebouncedInput from './debounced-input';

jest.useFakeTimers();

describe('DebouncedInput Component', () => {
  test('updates value after debounce time', () => {
    render(<DebouncedInput />);
    const input = screen.getByPlaceholderText(/type something.../i);

    fireEvent.change(input, { target: { value: 'React' } });
    expect(screen.queryByText(/Typed Value:/i)).not.toBeInTheDocument();

    jest.advanceTimersByTime(500);
    expect(screen.getByText(/Typed Value: React/i)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState, useEffect } from 'react';

const DebouncedInput = () => {
  const [inputValue, setInputValue] = useState('');
  const [debouncedValue, setDebouncedValue] = useState('');

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(inputValue);
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [inputValue]);

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-sm">
      <label htmlFor="debounced-input" className="block mb-2 text-gray-700">
        Type Something:
      </label>
      <input
        id="debounced-input"
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Type something..."
        className="w-full p-2 border rounded mb-4"
      />
      {debouncedValue && (
        <p className="text-gray-700">Typed Value: {debouncedValue}</p>
      )}
    </div>
  );
};

export default DebouncedInput;
`;

const starterCode = `import React, { useState, useEffect } from 'react';

const DebouncedInput = () => {
  const [inputValue, setInputValue] = useState('');
  const [debouncedValue, setDebouncedValue] = useState('');

  useEffect(() => {
    // TODO: Implement debounce logic here
  }, [inputValue]);

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-sm">
      <label htmlFor="debounced-input" className="block mb-2 text-gray-700">
        Type Something:
      </label>
      <input
        id="debounced-input"
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Type something..."
        className="w-full p-2 border rounded mb-4"
      />
      {/* TODO: Display debounced value here */}
    </div>
  );
};

export default DebouncedInput;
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
          Learn how to implement a debounced input field using React&apos;s
          <code>useEffect</code> hook. This will help optimize performance by
          reducing the frequency of state updates.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Search fields with delayed API calls.</li>
          <li>• Optimizing state updates for real-time inputs.</li>
          <li>• Creating smooth user experiences for dynamic forms.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a debounced input field where the displayed value updates
          only after the user stops typing for 500ms.
        </p>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              useEffect
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              State Management
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              Debounce
            </code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/synchronizing-with-effects"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Synchronizing with Effects</span>
          </a>
          <a
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• MDN Docs: Functions</span>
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
          Learn how to create a debounced input field using the
          <code>useEffect</code> hook. This implementation reduces the frequency
          of updates and improves performance for real-time applications.
        </p>
      </div>

      {/* Step Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Manage State Variables</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useState</code> to manage two state variables:
          <code>inputValue</code> for the current input and
          <code>debouncedValue</code> for the delayed output.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Implement Debouncing Logic</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useEffect</code> to set a timeout that updates the debounced
          value after 500ms. Clear the timeout whenever the input value changes
          to ensure only the latest input is processed.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">3️⃣ Render the Debounced Output</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Display the debounced value dynamically as the user types.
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
            • Forgetting to clear the timeout in <code>useEffect</code>, causing
            unnecessary delays.
          </li>
          <li>
            • Not initializing state properly, leading to undefined values in
            the UI.
          </li>
          <li>
            • Using a debounce time that is too short or too long, resulting in
            poor user experience.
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
    "/debounced-input.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/debounced-input.js"],
    activeFile: "/debounced-input.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
