// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React, { useState } from 'react';
import OptimizeList from './OptimizeList';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-teal-200">
      <h1 className="text-2xl font-bold mb-4">Optimize List with useMemo</h1>
      <OptimizeList />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import OptimizeList from './OptimizeList';

describe('OptimizeList Component', () => {
  test('filters the list correctly', () => {
    render(<OptimizeList />);
    const input = screen.getByPlaceholderText(/filter items/i);

    fireEvent.change(input, { target: { value: 'Item 1' } });

    expect(screen.getByText('Item 1')).toBeInTheDocument();
    expect(screen.queryByText('Item 2')).not.toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState, useMemo } from 'react';

const OptimizeList = () => {
  const [filter, setFilter] = useState('');
  const items = [
    'Item 1',
    'Item 2',
    'Item 3',
    'Item 4',
    'Item 5',
    'Item 6',
    'Item 7',
    'Item 8',
  ];

  const filteredItems = useMemo(() => {
    console.log('Filtering items...');
    return items.filter(item =>
      item.toLowerCase().includes(filter.toLowerCase())
    );
  }, [filter]);

  return (
    <div className="p-4 bg-white rounded shadow-md w-full max-w-md">
      <input
        type="text"
        placeholder="Filter items"
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full p-2 border rounded mb-4"
      />
      <ul className="list-disc pl-6 space-y-2">
        {filteredItems.map(item => (
          <li key={item} className="text-gray-700">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default OptimizeList;
`;

const starterCode = `import React, { useState } from 'react';

const OptimizeList = () => {
  const [filter, setFilter] = useState('');
  const items = [
    'Item 1',
    'Item 2',
    'Item 3',
    'Item 4',
    'Item 5',
    'Item 6',
    'Item 7',
    'Item 8',
  ];

  // TODO: Use useMemo to optimize the filtered list computation
  const filteredItems = items; // Replace this with the memoized version

  return (
    <div className="p-4 bg-white rounded shadow-md w-full max-w-md">
      <input
        type="text"
        placeholder="Filter items"
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full p-2 border rounded mb-4"
      />
      <ul className="list-disc pl-6 space-y-2">
        {filteredItems.map(item => (
          <li key={item} className="text-gray-700">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default OptimizeList;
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
          Learn how to optimize React components using the <code>useMemo</code>{" "}
          hook. In this challenge, you will implement a memoized function to
          filter a list of items efficiently.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Optimizing computationally expensive operations.</li>
          <li>• Preventing unnecessary renders for large datasets.</li>
          <li>• Improving performance in filtered or sorted lists.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Use the <code>useMemo</code> hook to memoize the filtered list of
          items based on the user&apos;s input.
        </p>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              useMemo
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              Array.filter
            </code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/optimizing-performance"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Optimizing Performance</span>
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
          Learn how to use <code>useMemo</code> to optimize list filtering in
          React. Memoization ensures the filter function runs only when the
          input changes, avoiding unnecessary computations.
        </p>
      </div>

      {/* Step Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Initialize State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useState</code> to manage the filter input. This will hold
          the user&apos;s input and trigger re-renders when updated.
        </p>

        <h4 className="font-medium">2️⃣ Use useMemo for Filtering</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useMemo</code> to memoize the filtered list. This ensures
          the filtering logic only runs when the input value changes.
        </p>

        <h4 className="font-medium">3️⃣ Display the Filtered List</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Render the filtered list dynamically based on the user&apos;s input.
          Use the array&apos;s <code>map</code> function to iterate over the
          filtered results.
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
        <h4 className="font-medium">✨ Pro Tips</h4>
        <ul className="ml-4 list-disc text-muted-foreground">
          <li>
            • Avoid overusing <code>useMemo</code> for trivial computations.
          </li>
          <li>• Use memoization when filtering or sorting large datasets.</li>
          <li>
            • Always define dependencies accurately to avoid stale results.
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
    "/OptimizeList.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/OptimizeList.js"],
    activeFile: "/OptimizeList.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
