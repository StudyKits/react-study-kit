// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import useFetch from './useFetch';

const App = () => {
  const { data, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts');

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-teal-100 to-green-200">
      <h1 className="text-2xl font-bold mb-4">Custom Fetch Hook</h1>
      {loading && <p className="text-gray-700">Loading...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}
      {data && (
        <ul className="space-y-2">
          {data.slice(0, 5).map(post => (
            <li key={post.id} className="bg-white p-4 rounded shadow">
              <h2 className="text-lg font-bold">{post.title}</h2>
              <p>{post.body}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default App;
`;

const appTestCode = `import { renderHook } from '@testing-library/react-hooks';
import useFetch from './useFetch';

describe('useFetch Custom Hook', () => {
  test('fetches data and returns loading, data, and error states', async () => {
    const { result, waitForNextUpdate } = renderHook(() =>
      useFetch('https://jsonplaceholder.typicode.com/posts')
    );

    expect(result.current.loading).toBe(true);
    expect(result.current.error).toBe(null);

    await waitForNextUpdate();

    expect(result.current.loading).toBe(false);
    expect(result.current.data.length).toBeGreaterThan(0);
    expect(result.current.error).toBe(null);
  });
});
`;

const solutionCode = `import { useState, useEffect } from 'react';

const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
};

export default useFetch;
`;

const starterCode = `import { useState, useEffect } from 'react';

const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // TODO: Implement the logic for fetching data from the given URL
  }, [url]);

  return { data, loading, error };
};

export default useFetch;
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
          Create a custom hook, <code>useFetch</code>, to handle API calls with
          loading and error states.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Simplifying API requests across your application.</li>
          <li>• Handling repetitive loading and error states.</li>
          <li>• Creating reusable hooks for consistent data fetching.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a custom hook <code>useFetch</code> that fetches data from a
          given API, tracks the loading state, and handles errors.
        </p>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              useState
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              useEffect
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              Custom Hooks
            </code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/reusing-logic-with-custom-hooks"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Reusing Logic with Custom Hooks</span>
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
          Learn how to create a custom hook to manage API calls. This includes
          tracking loading, data, and error states.
        </p>
      </div>

      {/* Step Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Initialize State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useState</code> to create state variables for{" "}
          <code>data</code>, <code>loading</code>, and <code>error</code>.
        </p>

        <h4 className="font-medium">2️⃣ Fetch Data in useEffect</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useEffect</code> to trigger the API call when the component
          mounts or when the <code>url</code> dependency changes.
        </p>

        <h4 className="font-medium">3️⃣ Handle Errors</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use a <code>try-catch</code> block to manage API errors gracefully and
          update the <code>error</code> state.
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
        <h4 className="font-medium">🌟 Pro Tips</h4>
        <ul className="ml-4 list-disc text-muted-foreground">
          <li>• Use memoization to avoid unnecessary re-fetching.</li>
          <li>
            • Test your custom hook with different APIs to ensure flexibility.
          </li>
          <li>• Extend the hook to accept options like HTTP headers.</li>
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
    "/useFetch.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/useFetch.js"],
    activeFile: "/useFetch.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
