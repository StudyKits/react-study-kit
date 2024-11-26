// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import StepCounter from './StepCounter';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-green-200">
      <StepCounter />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import StepCounter from './StepCounter';

describe('StepCounter Component', () => {
  test('increments and decrements the counter by a step value', () => {
    render(<StepCounter />);
    const incrementButton = screen.getByText(/Increment/);
    const decrementButton = screen.getByText(/Decrement/);
    const stepInput = screen.getByPlaceholderText(/Enter step/);
    const countDisplay = screen.getByText(/Count:/);

    fireEvent.change(stepInput, { target: { value: '3' } });
    fireEvent.click(incrementButton);
    expect(countDisplay).toHaveTextContent('Count: 3');

    fireEvent.click(decrementButton);
    expect(countDisplay).toHaveTextContent('Count: 0');
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const StepCounter = () => {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const increment = () => setCount(count + step);
  const decrement = () => setCount(count - step);

  return (
    <div className="p-6 bg-white rounded-lg shadow-md text-center border border-gray-300">
      <h1 className="text-xl font-bold text-gray-800">Count: {count}</h1>
      <div className="flex justify-center mt-4 space-x-2">
        <button
          onClick={decrement}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Decrement
        </button>
        <button
          onClick={increment}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Increment
        </button>
      </div>
      <input
        type="number"
        placeholder="Enter step"
        value={step}
        onChange={(e) => setStep(Number(e.target.value))}
        className="mt-4 px-4 py-2 border border-gray-300 rounded w-full text-center"
      />
    </div>
  );
};

export default StepCounter;
`;

const starterCode = `import React, { useState } from 'react';

// StepCounter Component
const StepCounter = () => {
  // Step 1: Set up state to track count and step
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  // TODO: Implement increment and decrement handlers
  return (
    <div className="p-6 bg-white rounded-lg shadow-md text-center border border-gray-300">
      <h1 className="text-xl font-bold text-gray-800">Count: {count}</h1>
      <div className="flex justify-center mt-4 space-x-2">
        <button
          onClick={() => {}}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Decrement
        </button>
        <button
          onClick={() => {}}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Increment
        </button>
      </div>
      <input
        type="number"
        placeholder="Enter step"
        value={step}
        onChange={(e) => {}}
        className="mt-4 px-4 py-2 border border-gray-300 rounded w-full text-center"
      />
    </div>
  );
};

export default StepCounter;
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
          Learn how to dynamically update state in React. Update the{" "}
          <strong>StepCounter</strong> component to increment or decrement the
          count based on a user-defined step size.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Building interactive counters with user-defined input.</li>
          <li>• Managing numeric state dynamically in forms or dashboards.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>StepCounter</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Track the count using <code>useState</code>.
          </li>
          <li>
            Track the step value using <code>useState</code>.
          </li>
          <li>
            Create buttons to increment or decrement the count by the step
            value.
          </li>
          <li>Add an input to update the step value dynamically.</li>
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
            <code className="px-1 py-0.5 text-sm">Dynamic State Updates</code>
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
          Updating state dynamically allows components to reflect user input in
          real time. Let’s break down how <strong>StepCounter</strong> works.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Managing Multiple States</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useState</code> to manage both the count and step values:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const [count, setCount] = useState(0);
const [step, setStep] = useState(1);`}</code>
        </div>

        <h4 className="font-medium">2️⃣ Dynamic Updates</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Write functions to update the count based on the step value:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const increment = () => setCount(count + step);
const decrement = () => setCount(count - step);`}</code>
        </div>

        <h4 className="font-medium">3️⃣ User Input Handling</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use an input field to allow users to dynamically update the step size:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`<input type="number" value={step} onChange={(e) => setStep(Number(e.target.value))} />`}</code>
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
            Validate user input to ensure it’s a positive number.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Provide a default step value for better usability.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to parse input values as numbers before updating state.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Allowing invalid step values (e.g., zero or negative).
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
    "/StepCounter.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/StepCounter.js"],
    activeFile: "/StepCounter.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
