// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import Wrapper from './Wrapper';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-yellow-100 to-orange-200">
      <Wrapper>
        <h1 className="text-2xl font-bold text-gray-800">Welcome to React!</h1>
        <p className="text-gray-600">This content is wrapped by the Wrapper component.</p>
      </Wrapper>
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Wrapper from './Wrapper';

describe('Wrapper Component', () => {
  test('renders children content correctly', () => {
    render(
      <Wrapper>
        <p>Test Content</p>
      </Wrapper>
    );
    expect(screen.getByText(/Test Content/)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React from 'react';

const Wrapper = ({ children }) => {
  return (
    <div className="p-6 border border-gray-300 rounded-lg bg-white shadow-md">
      {children}
    </div>
  );
};

export default Wrapper;
`;

const starterCode = `import React from 'react';

// Wrapper Component
const Wrapper = ({ children }) => {
  // TODO: Render the children prop inside a styled div
  return <div></div>;
};

export default Wrapper;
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
          Learn how to use the <code>children</code> prop in React. Create a{" "}
          <strong>Wrapper</strong> component that wraps and displays any content
          passed to it.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Building reusable layout components.</li>
          <li>• Wrapping dynamic content like modals or cards.</li>
          <li>• Passing arbitrary content to components.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>Wrapper</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Accept a <code>children</code> prop.
          </li>
          <li>
            Render the content passed as <code>children</code> inside a styled{" "}
            <code>div</code>.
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
            <code className="px-1 py-0.5 text-sm">Children</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/passing-props-to-a-component#children"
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
          The <strong>children</strong> prop allows components to accept and
          render nested content. Here&apos;s how to implement the Wrapper
          component step by step.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Using the Children Prop</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          In React, the <code>children</code> prop is a special prop
          automatically passed to components. It represents everything nested
          inside the component&apos;s opening and closing tags.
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
            Use <code>children</code> to make components highly reusable.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Add default styling to the wrapper to keep the content consistent.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to include <code>{`{children}`}</code> in the
            component&apos;s return statement.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Over-styling the wrapper and breaking nested content layouts.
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
    "/Wrapper.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/Wrapper.js"],
    activeFile: "/Wrapper.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
