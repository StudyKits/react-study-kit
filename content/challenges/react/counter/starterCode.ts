import { ChallengeConfiguration } from "@/lib/types";

const challengeCode = `import React, { useState } from 'react';

import './tailwind-config.js';

const Counter = () => {
  const [count, setCount] = useState(0);

  // Function to increment the count
  const increment = () => {
    // Your code here
  };

  // Function to decrement the count
  const decrement = () => {
    // Your code here
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gray-100">
      <div className="mb-4 text-2xl font-bold" data-testid="count">{count}</div>
      <div>
        <button
          onClick={increment}
          className="px-4 py-2 mx-2 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-opacity-75"
          data-testid="increment"
        >
          Increment
        </button>
        <button
          onClick={decrement}
          className="px-4 py-2 mx-2 bg-red-500 text-white font-semibold rounded-lg shadow-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-75"
          data-testid="decrement"
        >
          Decrement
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
import Counter from './App';

describe('Counter Component', () => {
  it('renders a counter with increment and decrement buttons', () => {
    render(<Counter />);

    const count = screen.getByTestId('count');
    const incrementButton = screen.getByTestId('increment');
    const decrementButton = screen.getByTestId('decrement');

    expect(count).toBeInTheDocument();
    expect(count).toHaveTextContent('0');

    fireEvent.click(incrementButton);
    expect(count).toHaveTextContent('1');

    fireEvent.click(decrementButton);
    expect(count).toHaveTextContent('0');
  });
});
`;

const tailwindCode = `tailwind.config = {
  important: true,
};`;

const counterConfiguration: ChallengeConfiguration = {
  files: {
    "/App.js": {
      code: challengeCode,
      readOnly: false,
    },
    "/App.test.js": {
      code: testCode,
      readOnly: true,
    },
    "/tailwind-config.js": {
      code: tailwindCode,
      readOnly: true,
    },
  },
  customSetup: {
    dependencies: {
      react: "latest",
      "react-dom": "latest",
      "react-scripts": "latest",
      "@testing-library/react": "^12.1.2",
      "@testing-library/jest-dom": "^5.14.1",
      "@testing-library/user-event": "^13.2.1",
      tailwindcss: "^3.3.0",
    },
  },
  options: {
    visibleFiles: ["/App.js"],
    activeFile: ".App.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};

export default counterConfiguration;
