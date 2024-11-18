import { ChallengeConfiguration } from "@/lib/types";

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

const testCode = `import React from 'react';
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

export const Description: React.FC = () => {
  return (
    <div className="space-y-4">
      <p>
        Build a simple Counter component that allows users to increment,
        decrement, and reset a count. Make it interactive and fun!
      </p>
      <p>Here are the requirements:</p>
      <ul className="ml-6 list-disc">
        <li>
          🟢 Increment the count by 1 when the &quot;Increment&quot; button is
          clicked.
        </li>
        <li>
          🔴 Decrement the count by 1 when the &quot;Decrement&quot; button is
          clicked, but ensure it doesn&apos;t go below 0.
        </li>
        <li>
          🔄 Reset the count to 0 when the &quot;Reset&quot; button is clicked.
        </li>
      </ul>
    </div>
  );
};

export const Solutions: React.FC = () => {
  return (
    <div className="space-y-4">
      <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight">
        🎯 Solution Time! 🛠️
      </h3>
      <pre className="rounded-lg border bg-muted p-4">
        <code className="font-mono text-sm">{solutionCode}</code>
      </pre>
    </div>
  );
};

export const challengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/Counter.tsx": { code: starterCode, readOnly: false },
    "/App.test.tsx": { code: testCode, readOnly: true },
    "/tailwind-config.ts": { code: tailwindCode, readOnly: true },
  },
  customSetup: {
    dependencies: {
      react: "^18.2.0",
      "react-dom": "^18.2.0",
      "react-scripts": "latest",
      "@testing-library/react": "^14.0.0",
      "@testing-library/jest-dom": "^6.0.0",
      "@testing-library/user-event": "^14.0.0",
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
