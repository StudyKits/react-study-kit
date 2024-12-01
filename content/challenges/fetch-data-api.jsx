// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import FetchDataAPI from './fetch-data-api';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200">
      <h1 className="text-2xl font-bold mb-4">Fetch Data with useEffect</h1>
      <FetchDataAPI />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import FetchDataAPI from './fetch-data-api';

describe('FetchDataAPI Component', () => {
  beforeEach(() => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () =>
          Promise.resolve([
            { id: 1, title: 'Test Post 1' },
            { id: 2, title: 'Test Post 2' },
          ]),
      })
    );
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  test('fetches and displays data from the API', async () => {
    render(<FetchDataAPI />);
    expect(screen.getByText(/Loading.../i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText(/Test Post 1/i)).toBeInTheDocument();
      expect(screen.getByText(/Test Post 2/i)).toBeInTheDocument();
    });
  });
});
`;

const solutionCode = `import React, { useEffect, useState } from 'react';

const FetchDataAPI = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-lg">
      <h2 className="text-lg font-semibold mb-4">Posts</h2>
      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
        <ul className="list-disc ml-6">
          {data.map((post) => (
            <li key={post.id} className="text-gray-700">{post.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default FetchDataAPI;
`;

const starterCode = `import React, { useEffect, useState } from 'react';

const FetchDataAPI = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Fetch data from an API and update the state
  }, []);

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-lg">
      <h2 className="text-lg font-semibold mb-4">Posts</h2>
      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : (
        <ul className="list-disc ml-6">
          {/* TODO: Render fetched data here */}
        </ul>
      )}
    </div>
  );
};

export default FetchDataAPI;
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
          Learn how to fetch and display data from an API using React&apos;s
          <code>useEffect</code> hook. Build a component that loads and displays
          a list of posts.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Building dashboards that fetch and display live data.</li>
          <li>• Integrating front-end components with REST APIs.</li>
          <li>• Handling data loading states in single-page applications.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a <code>useEffect</code> hook to fetch data from an API and
          display it in a styled list.
        </p>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              useEffect
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              Fetching Data
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              Async/Await
            </code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/synchronizing-with-effects"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Synchronizing with Effects</span>
          </a>
          <a
            href="https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• MDN Docs: Fetch API</span>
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
          Learn how to use the <code>useEffect</code> hook to fetch data from an
          API and display it dynamically. We&apos;ll also handle loading states
          to improve the user experience.
        </p>
      </div>

      {/* Step Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Initialize State Variables</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useState</code> to manage two states: <code>data</code> for
          storing the fetched results and <code>loading</code> for managing the
          loading state.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Fetch Data with useEffect</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the <code>useEffect</code> hook to fetch data from an API. Inside
          the effect, call
          <code>fetch</code> and handle the response using{" "}
          <code>async/await</code>.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">3️⃣ Handle Loading and Error States</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Set the <code>loading</code> state to true when fetching begins and
          false when it completes. Add error handling to log any issues during
          the fetch.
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

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 list-disc text-muted-foreground">
          <li>• Forgetting to clean up asynchronous calls in useEffect.</li>
          <li>
            • Not handling loading states properly, resulting in a poor user
            experience.
          </li>
          <li>• Forgetting to catch errors during data fetching.</li>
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
    "/fetch-data-api.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/fetch-data-api.js"],
    activeFile: "/fetch-data-api.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
