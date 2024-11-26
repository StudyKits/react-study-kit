// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import FunctionalCounter from './FunctionalCounter';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-blue-200">
      <FunctionalCounter />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import FunctionalCounter from './FunctionalCounter';

describe('FunctionalCounter Component', () => {
  test('increments and decrements counter based on previous state', () => {
    render(<FunctionalCounter />);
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

const FunctionalCounter = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const decrement = () => {
    setCount((prevCount) => Math.max(0, prevCount - 1));
  };

  return (
    <div className="p-6 bg-white rounded shadow-md text-center border border-gray-300">
      <h1 className="text-xl font-bold text-gray-800">Count: {count}</h1>
      <div className="mt-4 space-y-2">
        <button
          onClick={increment}
          className="w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Increment
        </button>
        <button
          onClick={decrement}
          className="w-full px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Decrement
        </button>
      </div>
    </div>
  );
};

export default FunctionalCounter;
`;

const starterCode = `import React, { useState } from 'react';

// FunctionalCounter Component
const FunctionalCounter = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    // TODO: Update the state to increment using the previous state
  };

  const decrement = () => {
    // TODO: Update the state to decrement using the previous state, ensuring it doesn't go below 0
  };

  return (
    <div className="p-6 bg-white rounded shadow-md text-center border border-gray-300">
      <h1 className="text-xl font-bold text-gray-800">Count: {count}</h1>
      <div className="mt-4 space-y-2">
        <button
          onClick={() => {}}
          className="w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Increment
        </button>
        <button
          onClick={() => {}}
          className="w-full px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Decrement
        </button>
      </div>
    </div>
  );
};

export default FunctionalCounter;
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
      <div>
        <h3 className="mb-2 font-medium">📝 Description</h3>
        <p className="text-muted-foreground">
          Create a counter that uses the functional form of{" "}
          <code>setState</code> to ensure state updates correctly based on the
          previous state.
        </p>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Building counters with dependent updates.</li>
          <li>• Managing complex state updates in real-time applications.</li>
        </ul>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>FunctionalCounter</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>Increment the counter by 1 using the previous state.</li>
          <li>
            Decrement the counter by 1 using the previous state, ensuring it
            doesn’t go below 0.
          </li>
        </ul>
      </div>
    </div>
  );
};

export const Solutions = () => {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="mb-2 font-medium">🎯 Solution Walkthrough</h3>
        <p className="text-muted-foreground">
          Using the functional form of <code>setState</code> ensures the counter
          updates correctly, even in cases of asynchronous state updates. Let’s
          break this down:
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Functional State Updates</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the functional form of <code>setState</code> to access the
          previous state:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const increment = () => {
  setCount((prevCount) => prevCount + 1);
};`}</code>
        </div>
        <h4 className="font-medium">2️⃣ Preventing Negative State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Ensure the state doesn’t go below 0 by using <code>Math.max</code>:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const decrement = () => {
  setCount((prevCount) => Math.max(0, prevCount - 1));
};`}</code>
        </div>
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
    "/FunctionalCounter.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/FunctionalCounter.js"],
    activeFile: "/FunctionalCounter.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
