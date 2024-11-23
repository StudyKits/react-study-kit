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

const challengeCode = `import React, { useState } from 'react';

// Counter Component
const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    // Increment the count by 1
  };

  const decrement = () => {
    // Decrement the count by 1 but do not go below 0
  };

  const reset = () => {
    // Reset the count to 0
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

export const Description: React.FC = () => {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">
        🎉 Let&apos;s Build a React Counter! 🚀
      </h1>
      <p>
        Welcome to the ultimate counter-building extravaganza! Your mission,
        should you choose to accept it (and you totally should), is to bring
        this simple but awesome Counter component to life.
      </p>
      <p>Here&apos;s what we need to make the magic happen:</p>
      <ol className="list-inside list-decimal space-y-2">
        <li>
          🟢 <strong>Increment:</strong> Make the &quot;Increment&quot; button
          increase the count by 1.
        </li>
        <li>
          🔴 <strong>Decrement:</strong> Make the &quot;Decrement&quot; button
          decrease the count by 1, but hey, no negative numbers allowed (we like
          positivity here).
        </li>
        <li>
          🔄 <strong>Reset:</strong> Make the &quot;Reset&quot; button reset the
          count to 0, because fresh starts are the best.
        </li>
      </ol>
      <details className="mt-4">
        <summary className="cursor-pointer">💡 Need a Hint?</summary>
        <ul className="ml-4 mt-2 list-inside list-disc">
          <li>
            Use <code className="rounded bg-gray-100 px-1">useState</code> to
            create and manage the count state.
          </li>
          <li>
            To keep the count from going below 0, try using{" "}
            <code className="rounded bg-gray-100 px-1">Math.max</code>.
          </li>
        </ul>
      </details>
      <p className="mt-4">
        Ready to test your skills? Jump into the code playground, flex those
        React muscles, and make this Counter component sing! 🎶
      </p>
    </div>
  );
};

export const Solutions: React.FC = () => {
  return (
    <div className="space-y-4">
      <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight">
        🎯 Solution Time! 🛠️
      </h3>

      <p className="leading-7">
        You did it! Let&apos;s break down the solution and make sure everything
        makes sense. Here&apos;s the completed Counter component:
      </p>

      <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-lg border bg-muted p-4">
        <code className="font-mono text-sm">
          {`import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  // 🔼 Increment function: Adds 1 to the current count
  const increment = () => {
    setCount(count + 1);
  };

  // 🔽 Decrement function: Subtracts 1, but ensures the count is not less than 0
  const decrement = () => {
    setCount((prevCount) => Math.max(0, prevCount - 1));
  };

  // 🔄 Reset function: Sets the count back to 0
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

export default Counter;`}
        </code>
      </pre>

      <div className="rounded-lg border bg-card p-4">
        <p className="font-semibold">Here&apos;s what&apos;s happening:</p>
        <ul className="my-2 ml-6 list-disc [&>li]:mt-2">
          <li>
            🟢{" "}
            <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm">
              increment
            </code>
            : Adds 1 to the count using{" "}
            <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm">
              setCount
            </code>
          </li>
          <li>
            🔴{" "}
            <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm">
              decrement
            </code>
            : Subtracts 1, but only if the count is above 0 (thanks,{" "}
            <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm">
              Math.max
            </code>
            !)
          </li>
          <li>
            🔄{" "}
            <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm">
              reset
            </code>
            : Resets the count back to 0 because starting fresh is always a good
            idea
          </li>
        </ul>
      </div>

      <p className="font-semibold">
        High fives all around—you crushed this! 🙌
      </p>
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
