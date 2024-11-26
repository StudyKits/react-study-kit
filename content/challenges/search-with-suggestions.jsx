// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import SearchWithSuggestions from './SearchWithSuggestions';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-blue-300">
      <SearchWithSuggestions />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import SearchWithSuggestions from './SearchWithSuggestions';

describe('SearchWithSuggestions Component', () => {
  test('displays suggestions based on input text', () => {
    render(<SearchWithSuggestions />);
    const input = screen.getByPlaceholderText('Search...');
    const suggestions = screen.queryByText(/apple/i);

    fireEvent.change(input, { target: { value: 'app' } });

    expect(suggestions).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const suggestionsList = ['Apple', 'Banana', 'Orange', 'Grapes', 'Watermelon'];

const SearchWithSuggestions = () => {
  const [search, setSearch] = useState('');
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);

  const handleChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    if (value.trim()) {
      const matches = suggestionsList.filter((item) =>
        item.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredSuggestions(matches);
    } else {
      setFilteredSuggestions([]);
    }
  };

  return (
    <div className="w-80 p-6 bg-white rounded-lg shadow-md">
      <input
        type="text"
        value={search}
        onChange={handleChange}
        placeholder="Search..."
        className="w-full p-2 border rounded"
      />
      <ul className="mt-4 space-y-2">
        {filteredSuggestions.map((suggestion, index) => (
          <li
            key={index}
            className="p-2 bg-gray-100 rounded hover:bg-gray-200"
          >
            {suggestion}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SearchWithSuggestions;
`;

const starterCode = `import React, { useState } from 'react';

const suggestionsList = ['Apple', 'Banana', 'Orange', 'Grapes', 'Watermelon'];

const SearchWithSuggestions = () => {
  const [search, setSearch] = useState('');
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);

  const handleChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    // TODO: Filter suggestionsList based on input value and update filteredSuggestions
  };

  return (
    <div className="w-80 p-6 bg-white rounded-lg shadow-md">
      <input
        type="text"
        value={search}
        onChange={handleChange}
        placeholder="Search..."
        className="w-full p-2 border rounded"
      />
      <ul className="mt-4 space-y-2">
        {filteredSuggestions.map((suggestion, index) => (
          <li
            key={index}
            className="p-2 bg-gray-100 rounded hover:bg-gray-200"
          >
            {suggestion}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SearchWithSuggestions;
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
          Create a search input field that displays suggestions from a
          predefined list based on the entered text.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Search bars in e-commerce websites.</li>
          <li>• Auto-complete features in form inputs.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement the <strong>SearchWithSuggestions</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>Filter suggestions based on user input.</li>
          <li>
            Display matching suggestions dynamically below the input field.
          </li>
        </ul>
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
              Filtering
            </code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/reference/react/useState"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: useState Hook</span>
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
          Learn how to filter and display suggestions dynamically based on user
          input.
        </p>
      </div>

      {/* Complete Solution */}
      <div className="space-y-3">
        <h4 className="font-medium">🎨 Complete Solution</h4>
        <div className="ml-4">
          <pre className="overflow-x-auto whitespace-pre-wrap break-words">
            <code className="text-sm">{solutionCode}</code>
          </pre>
        </div>
      </div>

      {/* Pro Tips */}
      <div>
        <h4 className="font-medium">💡 Pro Tips</h4>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>
            • Use <code>toLowerCase()</code> for case-insensitive matching.
          </li>
          <li>• Reset suggestions when the input field is cleared.</li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Watch Out For</h4>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>• Not handling empty input properly.</li>
          <li>• Forgetting to clear suggestions when input is cleared.</li>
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
    "/SearchWithSuggestions.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/SearchWithSuggestions.js"],
    activeFile: "/SearchWithSuggestions.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
