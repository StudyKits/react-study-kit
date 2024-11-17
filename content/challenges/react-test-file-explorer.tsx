import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import Counter from './Counter';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Counter />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useState } from 'react';

type CountState = number;

const Counter: React.FC = () => {
  const [count, setCount] = useState<CountState>(0);

  const increment = () => {
  };

  const decrement = () => {
  };

  const reset = () => {
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Counter</h2>
      <p className="text-lg mb-4">Count: {count}</p>
      <button onClick={increment} className="bg-blue-500 text-white px-4 py-2 rounded mr-2">Increment</button>
      <button onClick={decrement} className="bg-red-500 text-white px-4 py-2 rounded mr-2">Decrement</button>
      <button onClick={reset} className="bg-gray-500 text-white px-4 py-2 rounded">Reset</button>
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

    // Increment the count
    fireEvent.click(incrementButton);
    expect(countDisplay).toHaveTextContent('Count: 1');

    // Decrement the count
    fireEvent.click(decrementButton);
    expect(countDisplay).toHaveTextContent('Count: 0');

    // Decrement should not go below 0
    fireEvent.click(decrementButton);
    expect(countDisplay).toHaveTextContent('Count: 0');

    // Reset the count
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

export const Description = () => {
  return (
    <div className="prose max-w-none">
      <h1>React Counter Challenge</h1>
      <p>
        Complete the Counter component by implementing the following
        functionality:
      </p>
      <ul>
        <li>
          The <code>increment</code> function should increase the count by 1
        </li>
        <li>
          The <code>decrement</code> function should decrease the count by 1,
          but not below 0
        </li>
        <li>
          The <code>reset</code> function should set the count back to 0
        </li>
      </ul>
      <p>
        The tests will verify that your implementation works correctly. Make
        sure all tests pass!
      </p>
    </div>
  );
};

export const Solutions = () => {
  return (
    <div className="prose max-w-none">
      <h3>Solution</h3>
      <pre>
        <code className="language-typescript">
          {`import React, { useState } from 'react';

type CountState = number;

const Counter: React.FC = () => {
  const [count, setCount] = useState<CountState>(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(prev => Math.max(0, prev - 1));
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Counter</h2>
      <p className="text-lg mb-4">Count: {count}</p>
      <button onClick={increment} className="bg-blue-500 text-white px-4 py-2 rounded mr-2">Increment</button>
      <button onClick={decrement} className="bg-red-500 text-white px-4 py-2 rounded mr-2">Decrement</button>
      <button onClick={reset} className="bg-gray-500 text-white px-4 py-2 rounded">Reset</button>
    </div>
  );
};

export default Counter;`}
        </code>
      </pre>
    </div>
  );
};

export const challengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": {
      code: appCode,
      readOnly: true,
    },
    "/Counter.tsx": {
      code: challengeCode,
      readOnly: false,
    },
    "/App.test.tsx": {
      code: testCode,
      readOnly: true,
    },
    "/tailwind-config.ts": {
      code: tailwindCode,
      readOnly: true,
    },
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
    visibleFiles: [
      "/Counter.tsx",
      "/App.tsx",
      "/App.test.tsx",
      "/tailwind-config.ts",
    ],
    activeFile: "/Counter.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};
