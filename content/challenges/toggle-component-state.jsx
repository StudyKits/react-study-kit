// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import Toggle from './Toggle';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-100 to-purple-200">
      <Toggle />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Toggle from './Toggle';

describe('Toggle Component', () => {
  test('toggles visibility of content', () => {
    render(<Toggle />);
    const button = screen.getByText(/Show Details/);
    fireEvent.click(button);
    expect(screen.getByText(/Here are some details.../)).toBeInTheDocument();
    fireEvent.click(button);
    expect(screen.queryByText(/Here are some details.../)).not.toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const Toggle = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => setIsVisible(!isVisible);

  return (
    <div className="p-6 bg-white rounded-lg shadow-md text-center border border-gray-300">
      <button
        onClick={toggleVisibility}
        className="px-4 py-2 mb-4 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        {isVisible ? 'Hide Details' : 'Show Details'}
      </button>
      {isVisible && (
        <p className="text-gray-700">Here are some details...</p>
      )}
    </div>
  );
};

export default Toggle;
`;

const starterCode = `import React, { useState } from 'react';

// Toggle Component
const Toggle = () => {
  // Step 1: Set up state to track visibility
  const [isVisible, setIsVisible] = useState(false);

  // TODO: Add a button to toggle visibility of the content
  return (
    <div className="p-6 bg-white rounded-lg shadow-md text-center border border-gray-300">
      {/* Add button and conditionally render content here */}
    </div>
  );
};

export default Toggle;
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
          Learn how to use the <code>useState</code> hook to manage toggle
          behavior in React. Update the <strong>Toggle</strong> component to
          show and hide content dynamically.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Building collapsible menus or dropdowns.</li>
          <li>• Managing modal or tooltip visibility.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>Toggle</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Use <code>useState</code> to manage visibility state.
          </li>
          <li>Add a button to toggle the visibility of some text content.</li>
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
            <code className="px-1 py-0.5 text-sm">Conditional Rendering</code>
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
          Toggling visibility in React involves managing state with the{" "}
          <code>useState</code> hook. Let’s break down how{" "}
          <strong>Toggle</strong> implements this behavior.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Setting Up State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useState</code> to create a boolean state variable that
          tracks whether the content is visible:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const [isVisible, setIsVisible] = useState(false);`}</code>
        </div>

        <h4 className="font-medium">2️⃣ Creating a Toggle Function</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Write a function to toggle the value of <code>isVisible</code>:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const toggleVisibility = () => setIsVisible(!isVisible);`}</code>
        </div>

        <h4 className="font-medium">3️⃣ Conditional Rendering</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use conditional rendering to display the content only when{" "}
          <code>isVisible</code> is true:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`{isVisible && <p>Here are some details...</p>}`}</code>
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
            Use meaningful button text to improve accessibility and user
            experience.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Initialize state with a value that reflects the component’s default
            behavior.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to toggle back the state, leaving content stuck in one
            state.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Using an unnecessary third-party library for simple toggling tasks.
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
    "/Toggle.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/Toggle.js"],
    activeFile: "/Toggle.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
