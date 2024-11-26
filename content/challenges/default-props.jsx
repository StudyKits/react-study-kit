// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import GreetingWithDefaults from './GreetingWithDefaults';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-yellow-100 to-orange-200 space-y-4">
      <GreetingWithDefaults name="Alex" />
      <GreetingWithDefaults />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import GreetingWithDefaults from './GreetingWithDefaults';

describe('GreetingWithDefaults Component', () => {
  test('renders greeting with provided name', () => {
    render(<GreetingWithDefaults name="Alex" />);
    expect(screen.getByText(/Hello, Alex!/)).toBeInTheDocument();
  });

  test('renders default greeting when name is not provided', () => {
    render(<GreetingWithDefaults />);
    expect(screen.getByText(/Hello, Guest!/)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React from 'react';

const GreetingWithDefaults = ({ name = 'Guest' }) => {
  return (
    <div className="text-center bg-white p-4 rounded-lg shadow-md border border-gray-300">
      <h1 className="text-2xl font-bold text-gray-800">Hello, {name}!</h1>
    </div>
  );
};

export default GreetingWithDefaults;
`;

const starterCode = `import React from 'react';

// GreetingWithDefaults Component
const GreetingWithDefaults = ({ name }) => {
  // TODO: Add a default value for the name prop
  return (
    <div className="text-center bg-white p-4 rounded-lg shadow-md border border-gray-300">
      <h1 className="text-2xl font-bold text-gray-800">Hello, {name}!</h1>
    </div>
  );
};

export default GreetingWithDefaults;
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
          Learn how to use default props to provide fallback values. Create a{" "}
          <strong>GreetingWithDefaults</strong> component that greets the user
          with their name or uses a default name if none is provided.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>
            • Ensuring components behave correctly even when some props are
            missing.
          </li>
          <li>
            • Reducing the need for additional checks or boilerplate code in
            your components.
          </li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>GreetingWithDefaults</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Add a default value for the <code>name</code> prop.
          </li>
          <li>
            Display the default name in the greeting if no <code>name</code>{" "}
            prop is provided.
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
            <code className="px-1 py-0.5 text-sm">Default Props</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/passing-props-to-a-component#default-values"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Default Props</span>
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
          Default props help ensure your components have fallback values when
          specific props are missing. Let’s explore how{" "}
          <strong>GreetingWithDefaults</strong> works.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Adding Default Values</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          You can use default parameters in the function signature to set
          default values for props. In this example, <code>name</code> defaults
          to <code>'Guest'</code>.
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
            Use default props to keep your components flexible and
            user-friendly.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Avoid setting defaults in multiple places; keep it centralized in
            the component definition.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to handle cases where props are undefined.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Overriding the default values unintentionally with null or
            undefined.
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
    "/GreetingWithDefaults.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/GreetingWithDefaults.js"],
    activeFile: "/GreetingWithDefaults.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
