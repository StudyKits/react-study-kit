// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import DynamicList from './DynamicList';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-yellow-100 to-yellow-200">
      <DynamicList />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import DynamicList from './DynamicList';

describe('DynamicList Component', () => {
  test('allows users to add and remove items dynamically', () => {
    render(<DynamicList />);
    const inputField = screen.getByPlaceholderText(/Enter a new item/);
    const addButton = screen.getByText(/Add Item/);

    // Add an item
    fireEvent.change(inputField, { target: { value: 'Test Item' } });
    fireEvent.click(addButton);
    expect(screen.getByText('Test Item')).toBeInTheDocument();

    // Remove the item
    const removeButton = screen.getByText(/Remove/);
    fireEvent.click(removeButton);
    expect(screen.queryByText('Test Item')).not.toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const DynamicList = () => {
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const handleAddItem = () => {
    if (inputValue.trim() !== '') {
      setItems([...items, inputValue]);
      setInputValue('');
    }
  };

  const handleRemoveItem = (indexToRemove) => {
    setItems(items.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md text-center border border-gray-300">
      <h1 className="text-xl font-bold text-gray-800">Dynamic List</h1>
      <div className="mt-4">
        <input
          type="text"
          placeholder="Enter a new item"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded w-full"
        />
        <button
          onClick={handleAddItem}
          className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 w-full"
        >
          Add Item
        </button>
      </div>
      <ul className="mt-4 space-y-2">
        {items.map((item, index) => (
          <li
            key={index}
            className="flex justify-between items-center px-4 py-2 border border-gray-300 rounded"
          >
            {item}
            <button
              onClick={() => handleRemoveItem(index)}
              className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DynamicList;
`;

const starterCode = `import React, { useState } from 'react';

// DynamicList Component
const DynamicList = () => {
  // Step 1: Set up state for the list of items
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const handleAddItem = () => {
    // TODO: Add the input value to the list and reset the input field
  };

  const handleRemoveItem = (indexToRemove) => {
    // TODO: Remove the item at the specified index
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md text-center border border-gray-300">
      <h1 className="text-xl font-bold text-gray-800">Dynamic List</h1>
      <div className="mt-4">
        <input
          type="text"
          placeholder="Enter a new item"
          value={inputValue}
          onChange={(e) => {}}
          className="px-4 py-2 border border-gray-300 rounded w-full"
        />
        <button
          onClick={() => {}}
          className="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 w-full"
        >
          Add Item
        </button>
      </div>
      <ul className="mt-4 space-y-2">
        {/* TODO: Render the list of items */}
      </ul>
    </div>
  );
};

export default DynamicList;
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
          Learn how to manage a list of items dynamically using{" "}
          <code>useState</code>. Update the <strong>DynamicList</strong>{" "}
          component to allow users to add and remove items.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Building interactive to-do lists.</li>
          <li>• Managing items in e-commerce shopping carts.</li>
          <li>• Creating dynamic forms with user-added fields.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>DynamicList</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>Add items to the list.</li>
          <li>Remove items from the list.</li>
          <li>Clear the input field after adding an item.</li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">useState</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Dynamic Rendering</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/state-a-components-memory"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: State</span>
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
          Dynamic lists allow users to add, remove, and manage items
          interactively. Let’s break down how <strong>DynamicList</strong>{" "}
          achieves this.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Managing State for the List</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useState</code> to store the list of items:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const [items, setItems] = useState([]);`}</code>
        </div>

        <h4 className="font-medium">2️⃣ Adding Items</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Update the state by appending the new item:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const handleAddItem = () => {
  setItems([...items, inputValue]);
};`}</code>
        </div>

        <h4 className="font-medium">3️⃣ Removing Items</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the <code>filter</code> method to remove the item at a specific
          index:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const handleRemoveItem = (indexToRemove) => {
  setItems(items.filter((_, index) => index !== indexToRemove));
};`}</code>
        </div>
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
      <div className="space-y-3">
        <h4 className="font-medium">💡 Pro Tips</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Validate user input before adding it to the list.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Clear the input field after adding an item to enhance user
            experience.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to validate input, leading to empty or invalid items.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Not handling edge cases, such as duplicate items.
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
    "/DynamicList.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/DynamicList.js"],
    activeFile: "/DynamicList.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
