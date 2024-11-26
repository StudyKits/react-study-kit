// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React, { useState } from 'react';
import ControlledButton from './ControlledButton';

const App = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-100 to-pink-200 space-y-4">
      <h1 className="text-2xl font-bold text-gray-800">Count: {count}</h1>
      <ControlledButton increment={increment} />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

describe('ControlledButton Component', () => {
  test('increments the count in the parent component when clicked', () => {
    render(<App />);
    const button = screen.getByText(/Click Me!/);
    fireEvent.click(button);
    expect(screen.getByText(/Count: 1/)).toBeInTheDocument();
    fireEvent.click(button);
    expect(screen.getByText(/Count: 2/)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React from 'react';

const ControlledButton = ({ increment }) => {
  return (
    <button
      onClick={increment}
      className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow-md transition duration-300"
    >
      Click Me!
    </button>
  );
};

export default ControlledButton;
`;

const starterCode = `import React from 'react';

// ControlledButton Component
const ControlledButton = ({ increment }) => {
  // TODO: Attach the increment function to the button's onClick handler
  return (
    <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow-md transition duration-300">
      Click Me!
    </button>
  );
};

export default ControlledButton;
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
          Learn how to pass functions as props from a parent component to a
          child component. Create a <strong>ControlledButton</strong> that
          triggers updates to the parent’s state.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>
            • Handling interactions in child components that affect parent
            state.
          </li>
          <li>
            • Building reusable and modular components with clear
            responsibilities.
          </li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>ControlledButton</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Accept an <code>increment</code> function as a prop.
          </li>
          <li>
            Attach the <code>increment</code> function to the button’s{" "}
            <code>onClick</code> prop.
          </li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Props</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Event Handling</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">
              Parent-Child Communication
            </code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/passing-props-to-a-component"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Passing Props to a Component</span>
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
          Passing functions as props enables child components to interact with
          and update the parent’s state. Let’s explore how the{" "}
          <strong>ControlledButton</strong> component achieves this.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Setting Up the Parent</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          The parent component defines the <code>increment</code> function and
          the <code>count</code> state. The <code>increment</code> function is
          passed as a prop to the <strong>ControlledButton</strong> component.
        </p>

        <h4 className="font-medium">2️⃣ Using the Function in the Child</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          The child component receives the <code>increment</code> function as a
          prop and attaches it to the button’s <code>onClick</code> handler.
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
            Use descriptive prop names like <code>onIncrement</code> to indicate
            their purpose.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Avoid directly modifying parent state from the child—always use
            functions passed via props.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to pass the function as a prop to the child.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Accidentally invoking the function instead of passing it (e.g.,{" "}
            <code>increment()</code> instead of <code>increment</code>).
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
    "/ControlledButton.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/ControlledButton.js"],
    activeFile: "/ControlledButton.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
