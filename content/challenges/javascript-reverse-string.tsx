import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import ReverseString from './ReverseString';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-pink-100 to-purple-200">
      <ReverseString />
    </div>
  );
};

export default App;
`;

const starterCode = `import React, { useState } from 'react';

// Reverse String Component
const ReverseString = () => {
  // Step 1: Set up a state variable to track user input
  const [input, setInput] = useState('');
  const [reversed, setReversed] = useState('');

  // Step 2: Create a function to handle reversing the string
  const reverseInput = () => {
    // TODO: Implement the logic to reverse the input string and update the reversed state
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg w-96 text-center border border-gray-200">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Reverse String</h2>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter a string..."
        className="w-full mb-4 p-2 border rounded-md text-gray-700"
      />
      <button
        onClick={reverseInput}
        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition"
      >
        Reverse
      </button>
      {reversed && (
        <p className="mt-4 text-lg font-medium text-gray-600">
          Reversed: <span className="text-gray-800">{reversed}</span>
        </p>
      )}
    </div>
  );
};

export default ReverseString;
`;

const solutionCode = `import React, { useState } from 'react';

// Reverse String Component
const ReverseString = () => {
  const [input, setInput] = useState('');
  const [reversed, setReversed] = useState('');

  const reverseInput = () => {
    setReversed(input.split('').reverse().join(''));
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg w-96 text-center border border-gray-200">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Reverse String</h2>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter a string..."
        className="w-full mb-4 p-2 border rounded-md text-gray-700"
      />
      <button
        onClick={reverseInput}
        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition"
      >
        Reverse
      </button>
      {reversed && (
        <p className="mt-4 text-lg font-medium text-gray-600">
          Reversed: <span className="text-gray-800">{reversed}</span>
        </p>
      )}
    </div>
  );
};

export default ReverseString;
`;

const testCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import "@testing-library/jest-dom";
import ReverseString from './ReverseString';

describe('ReverseString Component', () => {
  test('reverses input string correctly', () => {
    render(<ReverseString />);

    const input = screen.getByPlaceholderText('Enter a string...');
    const button = screen.getByText('Reverse');

    // Input a string and reverse it
    fireEvent.change(input, { target: { value: 'hello' } });
    fireEvent.click(button);

    expect(screen.getByText(/Reversed:/)).toHaveTextContent('Reversed: olleh');
  });

  test('handles empty input gracefully', () => {
    render(<ReverseString />);

    const input = screen.getByPlaceholderText('Enter a string...');
    const button = screen.getByText('Reverse');

    // Leave the input empty and reverse it
    fireEvent.change(input, { target: { value: '' } });
    fireEvent.click(button);

    expect(screen.queryByText(/Reversed:/)).not.toBeInTheDocument();
  });
});
`;

const tailwindCode = `import type { Config } from 'tailwindcss';

const config = {
  content: [],
  theme: {
    extend: {},
  },
  plugins: [],
} satisfies Config;

export default config;
`;

export const Description: React.FC = () => {
  return (
    <div className="space-y-4">
      <p>
        Your mission: Create a React component that takes an input string,
        reverses it, and displays the result. Let&apos;s flip things around!
      </p>
      <p>Here&apos;s what you need to do:</p>
      <ul className="ml-6 list-disc">
        <li>🎤 Create an input field to capture the user&apos;s string.</li>
        <li>
          🔄 Add a button that reverses the string when clicked and displays the
          reversed string.
        </li>
        <li>💬 Handle cases where the input is empty (show nothing).</li>
      </ul>
      <details className="mt-4">
        <summary className="cursor-pointer">💡 Need a Hint?</summary>
        <ul className="ml-4 mt-2 list-inside list-disc">
          <li>
            Use <code className="rounded bg-gray-100 px-1">useState</code> to
            manage the input and reversed strings.
          </li>
          <li>
            Use <code className="rounded bg-gray-100 px-1">split</code>,{" "}
            <code className="rounded bg-gray-100 px-1">reverse</code>, and{" "}
            <code className="rounded bg-gray-100 px-1">join</code> to reverse
            the string.
          </li>
        </ul>
      </details>
    </div>
  );
};

export const Solutions: React.FC = () => {
  return (
    <div className="space-y-4">
      <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight">
        🎯 Solution Time! 🛠️
      </h3>
      <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-lg border bg-muted p-4">
        <code className="font-mono text-sm">{solutionCode}</code>
      </pre>
    </div>
  );
};

export const challengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/ReverseString.tsx": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/ReverseString.tsx"],
    activeFile: "/ReverseString.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};
