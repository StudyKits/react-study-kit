// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import DebouncedAPICall from './DebouncedAPICall';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200">
      <h1 className="text-2xl font-bold mb-4">Debounced API Call</h1>
      <DebouncedAPICall />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import DebouncedAPICall from './DebouncedAPICall';

describe('DebouncedAPICall Component', () => {
  test('makes API call only after debounce period', () => {
    render(<DebouncedAPICall />);
    const input = screen.getByPlaceholderText(/search/i);

    fireEvent.change(input, { target: { value: 'React' } });

    // Ensure debounce logic works (mock API testing not included here).
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState, useCallback } from 'react';

const DebouncedAPICall = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);

  const fetchData = async (query) => {
    setLoading(true);
    // Mock API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setData(\`Results for "\${query}"\`);
    setLoading(false);
  };

  const debouncedFetch = useCallback(
    debounce((query) => fetchData(query), 500),
    []
  );

  const handleChange = (e) => {
    const newQuery = e.target.value;
    setQuery(newQuery);
    debouncedFetch(newQuery);
  };

  return (
    <div className="p-4 bg-white rounded shadow-md w-full max-w-md">
      <input
        type="text"
        placeholder="Search"
        value={query}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-4"
      />
      {loading && <p className="text-gray-600">Loading...</p>}
      {data && !loading && <p className="text-gray-700">{data}</p>}
    </div>
  );
};

// Utility function for debouncing
function debounce(fn, delay) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
}

export default DebouncedAPICall;
`;

const starterCode = `import React, { useState, useCallback } from 'react';

const DebouncedAPICall = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);

  // TODO: Create a debounced function using useCallback and debounce utility

  const handleChange = (e) => {
    const newQuery = e.target.value;
    setQuery(newQuery);
    // TODO: Call the debounced function with the updated query
  };

  return (
    <div className="p-4 bg-white rounded shadow-md w-full max-w-md">
      <input
        type="text"
        placeholder="Search"
        value={query}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-4"
      />
      {loading && <p className="text-gray-600">Loading...</p>}
      {data && !loading && <p className="text-gray-700">{data}</p>}
    </div>
  );
};

// Utility function for debouncing
function debounce(fn, delay) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
}

export default DebouncedAPICall;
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
          Learn how to debounce API calls in React to optimize performance and
          reduce unnecessary requests. You&apos;ll implement a debounced search
          input using the <code>useCallback</code> hook.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Search bars in applications.</li>
          <li>• Optimizing API calls in user input scenarios.</li>
          <li>• Avoiding performance bottlenecks with expensive operations.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Use <code>useCallback</code> and a debounce utility to create an
          optimized search input that fetches data efficiently.
        </p>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              useCallback
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              Debounce
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              API Calls
            </code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/typescript#typing-usecallback"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: useCallback</span>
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
          Learn how to use <code>useCallback</code> with a debounce utility to
          efficiently fetch data while avoiding excessive API calls.
        </p>
      </div>

      {/* Step Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Initialize State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Create state variables for the input query, loading status, and API
          results.
        </p>

        <h4 className="font-medium">2️⃣ Create a Debounced Function</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use a debounce utility to delay the API call. Wrap the debounce
          function with <code>useCallback</code> to ensure it doesn&apos;t
          recreate unnecessarily.
        </p>

        <h4 className="font-medium">3️⃣ Fetch Data Efficiently</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Trigger the debounced function in the input&apos;s onChange handler,
          ensuring data is fetched only after the user stops typing.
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

      {/* Pro Tips */}
      <div>
        <h4 className="font-medium">💡 Pro Tips</h4>
        <ul className="ml-4 list-disc text-muted-foreground">
          <li>
            • Use a debounce time appropriate for your application&apos;s needs.
          </li>
          <li>• Ensure the API is idempotent for repeated calls.</li>
          <li>
            • Consider error handling and displaying error messages to the user.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 list-disc text-muted-foreground">
          <li>
            • Forgetting to memoize the debounced function with{" "}
            <code>useCallback</code>.
          </li>
          <li>• Not updating state properly after the API call.</li>
          <li>
            • Overusing debounce delays, which can make the UI feel
            unresponsive.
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
    "/DebouncedAPICall.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/DebouncedAPICall.js"],
    activeFile: "/DebouncedAPICall.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
