// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import DependentDropdowns from './DependentDropdowns';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-green-200">
      <DependentDropdowns />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import DependentDropdowns from './DependentDropdowns';

describe('DependentDropdowns Component', () => {
  test('updates second dropdown options based on first dropdown selection', () => {
    render(<DependentDropdowns />);

    const categoryDropdown = screen.getByLabelText(/Select a Category/i);
    const optionsDropdown = screen.getByLabelText(/Select an Option/i);

    fireEvent.change(categoryDropdown, { target: { value: 'Fruits' } });
    expect(screen.getByText('Apple')).toBeInTheDocument();
    expect(screen.getByText('Banana')).toBeInTheDocument();

    fireEvent.change(categoryDropdown, { target: { value: 'Vegetables' } });
    expect(screen.getByText('Carrot')).toBeInTheDocument();
    expect(screen.getByText('Spinach')).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const DependentDropdowns = () => {
  const categories = {
    Fruits: ['Apple', 'Banana', 'Cherry'],
    Vegetables: ['Carrot', 'Spinach', 'Broccoli'],
  };

  const [selectedCategory, setSelectedCategory] = useState('');
  const [options, setOptions] = useState([]);

  const handleCategoryChange = (event) => {
    const category = event.target.value;
    setSelectedCategory(category);
    setOptions(categories[category] || []);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md w-80">
      <label className="block mb-2 font-medium text-gray-800" htmlFor="category">
        Select a Category:
      </label>
      <select
        id="category"
        value={selectedCategory}
        onChange={handleCategoryChange}
        className="w-full mb-4 p-2 border rounded-lg"
      >
        <option value="">-- Choose a Category --</option>
        {Object.keys(categories).map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <label className="block mb-2 font-medium text-gray-800" htmlFor="options">
        Select an Option:
      </label>
      <select id="options" className="w-full p-2 border rounded-lg">
        <option value="">-- Choose an Option --</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default DependentDropdowns;
`;

const starterCode = `import React, { useState } from 'react';

const DependentDropdowns = () => {
  const categories = {
    Fruits: ['Apple', 'Banana', 'Cherry'],
    Vegetables: ['Carrot', 'Spinach', 'Broccoli'],
  };

  const [selectedCategory, setSelectedCategory] = useState('');
  const [options, setOptions] = useState([]);

  const handleCategoryChange = (event) => {
    // TODO: Update selectedCategory and set options based on the category
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md w-80">
      <label className="block mb-2 font-medium text-gray-800" htmlFor="category">
        Select a Category:
      </label>
      <select
        id="category"
        value={selectedCategory}
        onChange={handleCategoryChange}
        className="w-full mb-4 p-2 border rounded-lg"
      >
        <option value="">-- Choose a Category --</option>
        {Object.keys(categories).map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <label className="block mb-2 font-medium text-gray-800" htmlFor="options">
        Select an Option:
      </label>
      <select id="options" className="w-full p-2 border rounded-lg">
        <option value="">-- Choose an Option --</option>
        {/* TODO: Render options dynamically */}
      </select>
    </div>
  );
};

export default DependentDropdowns;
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
          Create a dropdown menu system where the options in the second dropdown
          depend on the selected category from the first dropdown.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• E-commerce websites for product filtering.</li>
          <li>• Dependent form fields for address selection (state/city).</li>
          <li>• Dynamic UI elements based on user input.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement two dropdown menus where the options in the second depend on
          the selection in the first. Ensure a smooth user experience with:
        </p>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>1. State management for selected category and options.</li>
          <li>2. Dynamic option rendering in the second dropdown.</li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">State Management</code>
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
            href="https://react.dev/learn/managing-state"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• Managing State in React</span>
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
          Build dependent dropdowns by managing the selected category state and
          dynamically updating the second dropdown options.
        </p>
      </div>

      {/* Explanation */}
      <div>
        <h4 className="font-medium">1️⃣ State Management</h4>
        <p className="ml-4 text-muted-foreground">
          Use <code>useState</code> to track the selected category and update
          the options dynamically.
        </p>
      </div>

      <div>
        <h4 className="font-medium">2️⃣ Dynamic Rendering</h4>
        <p className="ml-4 text-muted-foreground">
          When the first dropdown changes, update the state to filter the second
          dropdown options.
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
            • Use objects for easy mapping between categories and options.
          </li>
          <li>• Provide a default empty state for better user experience.</li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Watch Out For</h4>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>• Forgetting to reset the second dropdown on category change.</li>
          <li>• Hardcoding options instead of using dynamic rendering.</li>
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
    "/DependentDropdowns.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/DependentDropdowns.js"],
    activeFile: "/DependentDropdowns.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
