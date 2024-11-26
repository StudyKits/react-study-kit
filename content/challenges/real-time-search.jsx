// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import RealTimeSearch from './RealTimeSearch';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-blue-200">
      <RealTimeSearch />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, fireEvent, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import RealTimeSearch from './RealTimeSearch';

describe('RealTimeSearch Component', () => {
  test('filters the list correctly based on search input', async () => {
    render(<RealTimeSearch />);
    const input = screen.getByPlaceholderText(/Search/);

    fireEvent.change(input, { target: { value: 'Item 1' } });
    await waitFor(() => expect(screen.getByText(/Item 1/)).toBeInTheDocument());
    expect(screen.queryByText(/Item 2/)).not.toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState, useEffect } from 'react';

const RealTimeSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [filteredItems, setFilteredItems] = useState([]);

  const items = [
    'Item 1',
    'Item 2',
    'Item 3',
    'Special Item',
    'Another Item',
  ];

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [searchQuery]);

  useEffect(() => {
    setFilteredItems(
      items.filter((item) =>
        item.toLowerCase().includes(debouncedQuery.toLowerCase())
      )
    );
  }, [debouncedQuery]);

  return (
    <div className="p-6 bg-white rounded shadow-md w-96">
      <h1 className="text-xl font-bold mb-4">Real-Time Search</h1>
      <input
        type="text"
        placeholder="Search..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full px-3 py-2 border rounded"
      />
      <ul className="mt-4 space-y-2">
        {filteredItems.map((item, index) => (
          <li key={index} className="text-gray-700">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RealTimeSearch;
`;

const starterCode = `import React, { useState, useEffect } from 'react';

// RealTimeSearch Component
const RealTimeSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredItems, setFilteredItems] = useState([]);
  const items = ['Item 1', 'Item 2', 'Item 3', 'Special Item', 'Another Item'];

  useEffect(() => {
    // TODO: Implement debouncing logic for the search query
  }, [searchQuery]);

  useEffect(() => {
    // TODO: Filter the items based on the debounced search query
  }, [/* TODO: Add dependencies for this effect */]);

  return (
    <div className="p-6 bg-white rounded shadow-md w-96">
      <h1 className="text-xl font-bold mb-4">Real-Time Search</h1>
      <input
        type="text"
        placeholder="Search..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full px-3 py-2 border rounded"
      />
      <ul className="mt-4 space-y-2">
        {/* TODO: Render the filtered list dynamically */}
      </ul>
    </div>
  );
};

export default RealTimeSearch;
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
          Create a real-time search input that filters a list dynamically, with
          a debouncing mechanism to optimize performance.
        </p>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Search functionality in e-commerce websites.</li>
          <li>• Optimizing performance in dynamic filtering systems.</li>
          <li>• Real-time data filtering in dashboards and apps.</li>
        </ul>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>RealTimeSearch</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>Implement a debouncing mechanism for the search input.</li>
          <li>Filter the items dynamically based on the search query.</li>
          <li>
            Display the filtered list in real-time after the debounce delay.
          </li>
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
          Real-time search with debouncing is a common feature in modern apps.
          It ensures a smoother user experience by delaying API calls or heavy
          computations. Here's how to implement it:
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Implementing Debouncing</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the <code>setTimeout</code> function to delay the update of the
          debounced query. Clear the timeout on cleanup to avoid overlapping
          calls:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`useEffect(() => {
  const handler = setTimeout(() => {
    setDebouncedQuery(searchQuery);
  }, 300);

  return () => {
    clearTimeout(handler);
  };
}, [searchQuery]);`}</code>
        </div>
        <h4 className="font-medium">2️⃣ Filtering the List</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Once the debounced query is updated, filter the list of items based on
          the query:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`useEffect(() => {
  setFilteredItems(
    items.filter(item => 
      item.toLowerCase().includes(debouncedQuery.toLowerCase())
    )
  );
}, [debouncedQuery]);`}</code>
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
    "/RealTimeSearch.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/RealTimeSearch.js"],
    activeFile: "/RealTimeSearch.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
