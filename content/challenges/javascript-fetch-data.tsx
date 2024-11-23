import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import FetchData from './FetchData';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-yellow-100 to-orange-200">
      <FetchData />
    </div>
  );
};

export default App;
`;

const starterCode = `import React, { useState } from 'react';

// Fetch Data Component
const FetchData = () => {
  // Step 1: Create a state to store fetched data
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  // Step 2: Create a function to fetch data from an API
  const fetchData = async () => {
    // TODO: Use fetch to retrieve data from a public API
    // Don't forget to handle loading states and errors!
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg text-center w-96 border border-gray-200">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Fetch Data</h2>
      <button
        onClick={fetchData}
        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition"
      >
        Fetch Data
      </button>
      {loading && <p className="mt-4 text-gray-600">Loading...</p>}
      <ul className="mt-4 text-left">
        {data.map((item, index) => (
          <li key={index} className="text-gray-800">
            {/* TODO: Display fetched data */}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FetchData;
`;

const solutionCode = `import React, { useState } from 'react';

// Fetch Data Component
const FetchData = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');
      const result = await response.json();
      setData(result.slice(0, 5)); // Limit to 5 items for simplicity
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg text-center w-96 border border-gray-200">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Fetch Data</h2>
      <button
        onClick={fetchData}
        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition"
      >
        Fetch Data
      </button>
      {loading && <p className="mt-4 text-gray-600">Loading...</p>}
      <ul className="mt-4 text-left">
        {data.map((item, index) => (
          <li key={index} className="text-gray-800">
            {item.title}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FetchData;
`;

const testCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import "@testing-library/jest-dom";
import FetchData from './FetchData';

describe('FetchData Component', () => {
  test('fetches and displays data correctly', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () =>
          Promise.resolve([
            { title: 'Post 1' },
            { title: 'Post 2' },
            { title: 'Post 3' },
          ]),
      })
    );

    render(<FetchData />);
    const fetchButton = screen.getByText('Fetch Data');

    // Click the button to fetch data
    fireEvent.click(fetchButton);

    // Check loading state
    expect(screen.getByText('Loading...')).toBeInTheDocument();

    // Wait for data to load
    const listItems = await screen.findAllByText(/Post/);
    expect(listItems).toHaveLength(3);

    global.fetch.mockClear();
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
        Your mission: Create a React component that fetches data from a public
        API and displays it in a list. Let&apos;s put your data-handling skills
        to the test!
      </p>
      <p>Here&apos;s what you need to do:</p>
      <ul className="ml-6 list-disc">
        <li>🛠️ Add a button that triggers a fetch request to a public API.</li>
        <li>
          📄 Display the data in a neat list (you can limit the number of items
          to keep things tidy).
        </li>
        <li>⏳ Show a loading message while the data is being fetched.</li>
      </ul>
      <details className="mt-4">
        <summary className="cursor-pointer">💡 Need a Hint?</summary>
        <ul className="ml-4 mt-2 list-inside list-disc">
          <li>
            Use <code className="rounded bg-gray-100 px-1">fetch</code> to make
            an HTTP request.
          </li>
          <li>
            Manage loading and error states with React&apos;s{" "}
            <code className="rounded bg-gray-100 px-1">useState</code>.
          </li>
          <li>
            Consider using a public API like{" "}
            <a
              href="https://jsonplaceholder.typicode.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 underline"
            >
              JSONPlaceholder
            </a>
            .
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
    "/FetchData.tsx": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/FetchData.tsx"],
    activeFile: "/FetchData.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};
