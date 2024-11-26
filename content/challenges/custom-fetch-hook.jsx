// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import DataFetcher from './DataFetcher';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-blue-200">
      <DataFetcher />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import DataFetcher from './DataFetcher';

describe('DataFetcher Component', () => {
  test('fetches and displays data correctly', async () => {
    render(<DataFetcher />);
    expect(screen.getByText(/Loading.../)).toBeInTheDocument();

    // Mock API response
    await waitFor(() => expect(screen.getByText(/Fetched Data:/)).toBeInTheDocument());
  });
});
`;

const solutionCode = `import React, { useState, useEffect } from 'react';

// Custom Hook for fetching data
const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(url);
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

const DataFetcher = () => {
  const { data, loading, error } = useFetch(
    'https://jsonplaceholder.typicode.com/posts'
  );

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="p-6 bg-white rounded shadow-md w-96">
      <h1 className="text-xl font-bold mb-4">Fetched Data:</h1>
      <ul className="list-disc pl-6">
        {data.slice(0, 5).map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default DataFetcher;
`;

const starterCode = `import React, { useState, useEffect } from 'react';

// Custom Hook for fetching data
const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // TODO: Fetch data from the given URL using fetch API
    // Update data, loading, and error states accordingly
  }, [url]);

  return { data, loading, error };
};

const DataFetcher = () => {
  // TODO: Use the useFetch hook to fetch data from a sample API
  return <div>Loading...</div>; // Update this to display the fetched data
};

export default DataFetcher;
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
          Create a reusable custom hook for fetching data from APIs and handle
          loading and error states dynamically.
        </p>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>
            • Centralizing data fetching logic for consistency and reusability.
          </li>
          <li>
            • Managing API responses, loading states, and errors in a clean way.
          </li>
          <li>• Reducing duplication in components needing data fetching.</li>
        </ul>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>useFetch</strong> hook and{" "}
          <strong>DataFetcher</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>Fetch data from an API using the custom hook.</li>
          <li>Display a loading state while fetching data.</li>
          <li>Handle and display error messages if the API call fails.</li>
          <li>Render the data after it is successfully fetched.</li>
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
          A custom hook for fetching data encapsulates the logic for making API
          calls, managing loading states, and handling errors. Here's how to
          build it:
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Creating the Hook</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Initialize state variables for <code>data</code>, <code>loading</code>
          , and <code>error</code>. Use the <code>useEffect</code> hook to fetch
          data when the URL changes:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(url);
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
};`}</code>
        </div>
        <h4 className="font-medium">2️⃣ Using the Hook</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          In the component, use the hook to manage API responses and
          conditionally render the UI:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const { data, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts');

if (loading) return <div>Loading...</div>;
if (error) return <div>Error: {error}</div>;

return (
  <ul>
    {data.map(item => <li key={item.id}>{item.title}</li>)}
  </ul>
);`}</code>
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
    "/DataFetcher.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/DataFetcher.js"],
    activeFile: "/DataFetcher.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
