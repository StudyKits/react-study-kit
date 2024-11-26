import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import DebounceSearch from './DebounceSearch';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-100 to-green-200">
      <DebounceSearch />
    </div>
  );
};

export default App;
`;

const starterCode = `import React, { useState } from 'react';

// Debounce Search Component
const DebounceSearch = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  // TODO: Implement a debouncing mechanism
  const handleSearch = (e) => {
    setQuery(e.target.value);
    // TODO: Trigger API call or search function with a delay
  };

  return (
    <div className="p-6">
      <input
        type="text"
        value={query}
        onChange={handleSearch}
        placeholder="Type to search..."
        className="w-full p-2 border rounded-lg mb-4"
      />
      <ul className="list-disc list-inside text-gray-600">
        {/* TODO: Render search results */}
      </ul>
    </div>
  );
};

export default DebounceSearch;
`;

const solutionCode = `import React, { useState, useEffect } from 'react';

const DebounceSearch = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [debouncedQuery, setDebouncedQuery] = useState(query);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500); // 500ms debounce delay

    return () => clearTimeout(handler);
  }, [query]);

  useEffect(() => {
    if (debouncedQuery) {
      setResults([
        \`Result for "\${debouncedQuery}" 1\`,
        \`Result for "\${debouncedQuery}" 2\`,
        \`Result for "\${debouncedQuery}" 3\`,
      ]);
    } else {
      setResults([]);
    }
  }, [debouncedQuery]);

  const handleSearch = (e) => {
    setQuery(e.target.value);
  };

  return (
    <div className="p-6">
      <input
        type="text"
        value={query}
        onChange={handleSearch}
        placeholder="Type to search..."
        className="w-full p-2 border rounded-lg mb-4"
      />
      <ul className="list-disc list-inside text-gray-600">
        {results.map((result, index) => (
          <li key={index}>{result}</li>
        ))}
      </ul>
    </div>
  );
};

export default DebounceSearch;
`;

export const Description: React.FC = () => {
  return (
    <div className="space-y-4">
      <p>
        Build a search bar that uses debouncing to delay the execution of the
        search function. This will improve performance and reduce unnecessary
        computations or API calls.
      </p>
      <p>Here&apos;s what you need to do:</p>
      <ul className="ml-6 list-disc">
        <li>📄 Create an input field to capture the user&apos;s query.</li>
        <li>🎯 Implement a debouncing mechanism to delay the search action.</li>
        <li>🎨 Display search results dynamically as the query changes.</li>
      </ul>
      <details className="mt-4">
        <summary className="cursor-pointer">💡 Need a Hint?</summary>
        <ul className="ml-4 mt-2 list-inside list-disc">
          <li>
            Use <code className="rounded bg-gray-100 px-1">setTimeout</code> and{" "}
            <code className="rounded bg-gray-100 px-1">clearTimeout</code> to
            implement debouncing.
          </li>
          <li>
            Store the debounced query in a state variable to track the actual
            value used for the search.
          </li>
        </ul>
      </details>
    </div>
  );
};

export const Solutions: React.FC = () => {
  return (
    <div className="space-y-4">
      <p>
        The solution uses a combination of <code>useState</code> and{" "}
        <code>useEffect</code> to implement debouncing. Here&apos;s how it
        works:
      </p>
      <ul className="ml-6 list-disc">
        <li>
          The <code>query</code> state is updated whenever the user types into
          the search input field.
        </li>
        <li>
          A <code>setTimeout</code> is used inside a <code>useEffect</code> to
          delay updating the <code>debouncedQuery</code> state. The delay is set
          to 500ms.
        </li>
        <li>
          When <code>debouncedQuery</code> changes, the effect triggers a
          simulated API call that updates the search results.
        </li>
        <li>
          The <code>clearTimeout</code> ensures the previous timer is canceled
          if the user types before the delay finishes.
        </li>
      </ul>
      <p>
        This pattern ensures the search function only runs when the user pauses
        typing, reducing unnecessary computations.
      </p>
      <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-lg border bg-muted p-4">
        <code className="font-mono text-sm">{solutionCode}</code>
      </pre>
    </div>
  );
};

export const challengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/DebounceSearch.tsx": { code: starterCode, readOnly: false },
  },
  customSetup: {
    dependencies: {
      react: "^18.2.0",
      "react-dom": "^18.2.0",
      "react-scripts": "latest",
      tailwindcss: "^3.3.0",
      typescript: "latest",
    },
  },
  options: {
    visibleFiles: ["/DebounceSearch.tsx"],
    activeFile: "/DebounceSearch.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};
