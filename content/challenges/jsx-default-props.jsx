// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import WelcomeMessage from './WelcomeMessage';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-purple-200">
      <WelcomeMessage />
      <WelcomeMessage name="Alex" />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import WelcomeMessage from './WelcomeMessage';

describe('WelcomeMessage Component', () => {
  test('renders default welcome message when no name is provided', () => {
    render(<WelcomeMessage />);
    expect(screen.getByText(/Welcome, Guest!/)).toBeInTheDocument();
  });

  test('renders personalized welcome message when name is provided', () => {
    render(<WelcomeMessage name="Alex" />);
    expect(screen.getByText(/Welcome, Alex!/)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React from 'react';

const WelcomeMessage = ({ name = "Guest" }) => {
  return (
    <div className="p-4 bg-white rounded-lg shadow-md text-center border border-gray-300">
      <h1 className="text-xl font-bold text-gray-800">Welcome, {name}!</h1>
    </div>
  );
};

export default WelcomeMessage;
`;

const starterCode = `import React from 'react';

// WelcomeMessage Component
const WelcomeMessage = ({ name }) => {
  // TODO: Use a default value for the name prop
  return (
    <div className="p-4 bg-white rounded-lg shadow-md text-center border border-gray-300">
      <h1 className="text-xl font-bold text-gray-800">Welcome, {name}!</h1>
    </div>
  );
};

export default WelcomeMessage;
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
          Learn how to use default props in React to provide fallback values.
          Update the <strong>WelcomeMessage</strong> component to display a
          default name if none is provided.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>
            • Ensuring components render gracefully with missing or undefined
            props.
          </li>
          <li>• Providing default behaviors for reusable components.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>WelcomeMessage</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Set a default value for the <code>name</code> prop.
          </li>
          <li>
            Display the default name if the <code>name</code> prop is undefined.
          </li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Default Props</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Fallback Values</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/passing-props-to-a-component#default-props"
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
          Default props allow developers to set fallback values for props,
          ensuring components render properly even when certain props are
          missing. Let’s break down how <strong>WelcomeMessage</strong> uses
          default props.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Setting Default Props</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the ES6 default parameter syntax to assign default values directly
          in the component function signature.
        </p>

        <h4 className="font-medium">2️⃣ Why Use Default Props?</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Default props provide a safeguard against undefined values, ensuring
          components render gracefully without additional checks.
        </p>

        <h4 className="font-medium">
          3️⃣ Combining Default Props with Dynamic Rendering
        </h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Default props can be combined with dynamic logic to create flexible
          and reusable components.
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
            Default props work well with prop destructuring for cleaner code.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Combine default props with prop validation for robust components.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to provide default values for essential props, leading to
            errors.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Overriding default props with undefined values unintentionally.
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
    "/WelcomeMessage.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/WelcomeMessage.js"],
    activeFile: "/WelcomeMessage.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
