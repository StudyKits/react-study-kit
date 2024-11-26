// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import ItemList from './ItemList';

const App = () => {
  const items = ['React', 'JavaScript', 'CSS', 'HTML'];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-indigo-200">
      <ItemList items={items} />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ItemList from './ItemList';

describe('ItemList Component', () => {
  test('renders a list of items dynamically', () => {
    const items = ['React', 'JavaScript', 'CSS', 'HTML'];
    render(<ItemList items={items} />);
    items.forEach(item => {
      expect(screen.getByText(item)).toBeInTheDocument();
    });
  });
});
`;

const solutionCode = `import React from 'react';

const ItemList = ({ items }) => {
  return (
    <ul className="list-disc space-y-2 text-gray-700">
      {items.map((item, index) => (
        <li key={index} className="text-lg font-semibold">
          {item}
        </li>
      ))}
    </ul>
  );
};

export default ItemList;
`;

const starterCode = `import React from 'react';

// ItemList Component
const ItemList = ({ items }) => {
  // TODO: Render the list of items dynamically using the map method
  return <ul></ul>;
};

export default ItemList;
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
          Learn how to dynamically render lists in JSX using the{" "}
          <code>map</code> method. Update the <strong>ItemList</strong>{" "}
          component to display a list of items passed as props.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Rendering lists of data like navigation menus or dropdowns.</li>
          <li>• Displaying dynamic content fetched from APIs.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>ItemList</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Use the <code>map</code> method to render list items dynamically
            from the <code>items</code> prop.
          </li>
          <li>
            Ensure each list item has a unique <code>key</code>.
          </li>
          <li>Apply basic styling for a clean layout.</li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">map</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Keys in Lists</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/rendering-lists"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Rendering Lists</span>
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
          Rendering lists in JSX allows developers to dynamically display
          content using the <code>map</code> method. Let’s break down how{" "}
          <strong>ItemList</strong> achieves this.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Using the map Method</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          The <code>map</code> method iterates over an array, transforming each
          item into JSX elements. This is ideal for rendering lists dynamically.
        </p>

        <h4 className="font-medium">2️⃣ Assigning Keys</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Each list item requires a unique <code>key</code> to help React
          identify changes. Use a unique value like the index or an ID.
        </p>

        <h4 className="font-medium">3️⃣ Combining Styles</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use a mix of Tailwind classes and JSX properties to style the list
          items for a clean and structured layout.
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
      <div className="space-y-3">
        <h4 className="font-medium">💡 Pro Tips</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Use meaningful keys to avoid React warnings.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Keep your render logic simple for readability and maintainability.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to assign a key, leading to React warnings.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Using the array index as a key in mutable lists, which can cause
            issues during reordering.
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
    "/ItemList.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/ItemList.js"],
    activeFile: "/ItemList.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
