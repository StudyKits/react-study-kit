// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import ItemList from './ItemList';

const App = () => {
  const items = ['React', 'JavaScript', 'CSS'];
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-teal-200">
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
  test('renders a list of items with keys', () => {
    const items = ['React', 'JavaScript', 'CSS'];
    render(<ItemList items={items} />);
    expect(screen.getByText(/React/)).toBeInTheDocument();
    expect(screen.getByText(/JavaScript/)).toBeInTheDocument();
    expect(screen.getByText(/CSS/)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React from 'react';

const ItemList = ({ items }) => {
  return (
    <ul className="list-disc space-y-2">
      {items.map((item, index) => (
        <li key={index} className="text-gray-800 font-medium">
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
  // TODO: Render a list of items dynamically using the map function
  // Use the key prop for each list item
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
          Learn how to dynamically render lists in React using the{" "}
          <code>map</code> function. Create an <strong>ItemList</strong>{" "}
          component that accepts an array of items as props and renders them as
          a list.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>
            • Rendering lists of dynamic content such as todos, users, or data
            from an API.
          </li>
          <li>• Creating structured and interactive UIs.</li>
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
            Use the <code>map</code> function to iterate over the{" "}
            <code>items</code> prop.
          </li>
          <li>
            Render each item inside an <code>&lt;li&gt;</code> tag.
          </li>
          <li>
            Apply the <code>key</code> prop for each list item.
          </li>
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
            <code className="px-1 py-0.5 text-sm">key</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/rendering-lists#rendering-lists"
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
          Rendering lists in React is a common task. Let’s break down how to use
          the <code>map</code> function and apply the <code>key</code> prop.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Rendering with map</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          The <code>map</code> function iterates over the array of items and
          returns JSX for each item. Each list item should have a unique{" "}
          <code>key</code> to help React efficiently update the DOM.
        </p>
        <div className="ml-4">
          <pre className="overflow-x-auto whitespace-pre-wrap">
            <code className="text-sm">{solutionCode}</code>
          </pre>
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
            Always use a unique <code>key</code> for each list item. If you
            don’t have a unique identifier, the array index can be used as a
            last resort.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            The <code>key</code> prop is for React’s internal use—it won’t be
            available in your component.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Using non-unique keys, which can cause issues with React’s
            rendering.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to add the <code>key</code> prop when rendering a list.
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
