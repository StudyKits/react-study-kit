// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import CustomStepCounter from './CustomStepCounter';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-teal-100 to-teal-200">
      <CustomStepCounter />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import CustomStepCounter from './CustomStepCounter';

describe('CustomStepCounter Component', () => {
  test('adjusts counter based on the step value', () => {
    render(<CustomStepCounter />);
    const incrementButton = screen.getByText(/Increment/);
    const decrementButton = screen.getByText(/Decrement/);
    const stepInput = screen.getByPlaceholderText(/Enter step value/);
    const countDisplay = screen.getByText(/Count:/);

    // Set step value and test increment
    fireEvent.change(stepInput, { target: { value: '3' } });
    fireEvent.click(incrementButton);
    expect(countDisplay).toHaveTextContent('Count: 3');

    // Test decrement
    fireEvent.click(decrementButton);
    expect(countDisplay).toHaveTextContent('Count: 0');
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const CustomStepCounter = () => {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const handleIncrement = () => {
    setCount(count + step);
  };

  const handleDecrement = () => {
    setCount(count - step);
  };

  const handleStepChange = (event) => {
    const value = parseInt(event.target.value, 10);
    setStep(isNaN(value) ? 1 : value);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md text-center border border-gray-300">
      <h1 className="text-xl font-bold text-gray-800">Count: {count}</h1>
      <div className="flex flex-col items-center mt-4 space-y-2">
        <input
          type="number"
          placeholder="Enter step value"
          onChange={handleStepChange}
          className="px-4 py-2 border border-gray-300 rounded w-full"
        />
        <button
          onClick={handleIncrement}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 w-full"
        >
          Increment
        </button>
        <button
          onClick={handleDecrement}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 w-full"
        >
          Decrement
        </button>
      </div>
    </div>
  );
};

export default CustomStepCounter;
`;

const starterCode = `import React, { useState } from 'react';

// CustomStepCounter Component
const CustomStepCounter = () => {
  // Step 1: Set up state for the count and step value
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const handleIncrement = () => {
    // TODO: Increment the count by the step value
  };

  const handleDecrement = () => {
    // TODO: Decrement the count by the step value
  };

  const handleStepChange = (event) => {
    // TODO: Update the step value based on user input
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md text-center border border-gray-300">
      <h1 className="text-xl font-bold text-gray-800">Count: {count}</h1>
      <div className="flex flex-col items-center mt-4 space-y-2">
        <input
          type="number"
          placeholder="Enter step value"
          onChange={() => {}}
          className="px-4 py-2 border border-gray-300 rounded w-full"
        />
        <button
          onClick={() => {}}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 w-full"
        >
          Increment
        </button>
        <button
          onClick={() => {}}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 w-full"
        >
          Decrement
        </button>
      </div>
    </div>
  );
};

export default CustomStepCounter;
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
          Learn how to update state dynamically based on user input. Update the{" "}
          <strong>CustomStepCounter</strong> component to allow users to adjust
          the increment or decrement step value.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>
            • Configuring counters or sliders dynamically in UI components.
          </li>
          <li>
            • Managing configurable step increments in games or simulations.
          </li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>CustomStepCounter</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Increment and decrement the counter by the user-defined step value.
          </li>
          <li>
            Ensure the step value defaults to 1 if input is invalid or empty.
          </li>
          <li>Reset the input field after the user enters a new step value.</li>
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
            <code className="px-1 py-0.5 text-sm">Input Handling</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Dynamic Updates</code>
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
          Dynamic state updates allow users to control the behavior of
          components. Let’s break down how <strong>CustomStepCounter</strong>{" "}
          achieves this.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Managing State for Count and Step</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useState</code> to store the count and step values:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const [count, setCount] = useState(0);
const [step, setStep] = useState(1);`}</code>
        </div>

        <h4 className="font-medium">2️⃣ Validating Step Input</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Ensure the step input defaults to 1 if it’s empty or invalid:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const handleStepChange = (event) => {
  const value = parseInt(event.target.value, 10);
  setStep(isNaN(value) ? 1 : value);
};`}</code>
        </div>

        <h4 className="font-medium">3️⃣ Increment and Decrement</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Update the count dynamically based on the current step:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const handleIncrement = () => setCount(count + step);
const handleDecrement = () => setCount(count - step);`}</code>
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
            Ensure input validation for better user experience.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Allow negative step values for decrementing more easily.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to validate step input, leading to unexpected behavior.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Not resetting the count properly after changes to the step value.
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
    "/CustomStepCounter.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/CustomStepCounter.js"],
    activeFile: "/CustomStepCounter.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
