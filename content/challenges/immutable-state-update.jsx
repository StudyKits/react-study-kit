// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import ImmutableStateUpdater from './ImmutableStateUpdater';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-green-200">
      <ImmutableStateUpdater />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ImmutableStateUpdater from './ImmutableStateUpdater';

describe('ImmutableStateUpdater Component', () => {
  test('adds and removes items immutably', () => {
    render(<ImmutableStateUpdater />);
    const inputField = screen.getByPlaceholderText(/Add a new item/);
    const addButton = screen.getByText(/Add Item/);

    fireEvent.change(inputField, { target: { value: 'Item 1' } });
    fireEvent.click(addButton);
    expect(screen.getByText('Item 1')).toBeInTheDocument();

    const removeButton = screen.getByText(/Remove/);
    fireEvent.click(removeButton);
    expect(screen.queryByText('Item 1')).not.toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const ImmutableStateUpdater = () => {
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const handleAddItem = () => {
    if (inputValue.trim() !== '') {
      setItems([...items, inputValue]);
      setInputValue('');
    }
  };

  const handleRemoveItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-80">
      <h1 className="text-xl font-bold text-gray-800 text-center">Immutable List</h1>
      <div className="mt-4 mb-4">
        <input
          type="text"
          placeholder="Add a new item"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="w-full px-3 py-2 border rounded"
        />
        <button
          onClick={handleAddItem}
          className="mt-2 w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Add Item
        </button>
      </div>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li
            key={index}
            className="flex justify-between items-center px-3 py-2 border rounded"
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

export default ImmutableStateUpdater;
`;

const starterCode = `import React, { useState } from 'react';

// ImmutableStateUpdater Component
const ImmutableStateUpdater = () => {
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const handleAddItem = () => {
    // TODO: Add the new item immutably to the list
  };

  const handleRemoveItem = (index) => {
    // TODO: Remove the item immutably based on the index
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-80">
      <h1 className="text-xl font-bold text-gray-800 text-center">Immutable List</h1>
      <div className="mt-4 mb-4">
        <input
          type="text"
          placeholder="Add a new item"
          value={inputValue}
          onChange={() => {}}
          className="w-full px-3 py-2 border rounded"
        />
        <button
          onClick={() => {}}
          className="mt-2 w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Add Item
        </button>
      </div>
      <ul className="space-y-2">
        {/* TODO: Render the list of items */}
      </ul>
    </div>
  );
};

export default ImmutableStateUpdater;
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
          Learn how to update state immutably when working with arrays in React.
        </p>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>
            • Avoiding unintended state mutations in dynamic applications.
          </li>
          <li>
            • Managing lists of data immutably in forms and user interfaces.
          </li>
        </ul>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>ImmutableStateUpdater</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>Add items to the list immutably.</li>
          <li>Remove items from the list immutably based on their index.</li>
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
          Updating state immutably is essential for React's performance and
          state management. Here's how to do it:
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Adding Items</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the spread operator to add items to the list without mutating the
          original state:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const handleAddItem = () => {
  setItems([...items, inputValue]);
};`}</code>
        </div>
        <h4 className="font-medium">2️⃣ Removing Items</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the <code>filter</code> method to remove items immutably:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const handleRemoveItem = (index) => {
  setItems(items.filter((_, i) => i !== index));
};`}</code>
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
    "/ImmutableStateUpdater.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/ImmutableStateUpdater.js"],
    activeFile: "/ImmutableStateUpdater.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
