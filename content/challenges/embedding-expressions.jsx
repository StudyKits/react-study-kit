// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import WelcomeMessage from './WelcomeMessage';

const App = () => {
  const name = 'React Learner';
  const currentTime = new Date().toLocaleTimeString();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200">
      <WelcomeMessage name={name} time={currentTime} />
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
  test('renders personalized welcome message with current time', () => {
    const { getByText } = render(
      <WelcomeMessage name="React Learner" time="12:00 PM" />
    );

    expect(getByText(/Hello, React Learner!/)).toBeInTheDocument();
    expect(getByText(/The time is: 12:00 PM/)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React from 'react';

const WelcomeMessage = ({ name, time }) => {
  return (
    <div className="p-6 bg-white rounded-lg shadow-md border border-gray-300 text-center">
      <h1 className="text-xl font-bold text-gray-800">Hello, {name}!</h1>
      <p className="text-sm text-gray-600">The time is: {time}</p>
    </div>
  );
};

export default WelcomeMessage;
`;

const starterCode = `import React from 'react';

// WelcomeMessage Component
const WelcomeMessage = ({ name, time }) => {
  // TODO: Embed the name and time props dynamically in the JSX
  return (
    <div className="p-6 bg-white rounded-lg shadow-md border border-gray-300 text-center">
      <h1 className="text-xl font-bold text-gray-800">Hello!</h1>
      <p className="text-sm text-gray-600">The time is: now</p>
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
          Learn how to embed JavaScript expressions inside JSX. Create a{" "}
          <strong>WelcomeMessage</strong> component that dynamically displays a
          name and the current time using JSX expressions.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>
            • Displaying dynamic user data like names, times, or messages.
          </li>
          <li>
            • Using JavaScript logic to conditionally render content in UI
            components.
          </li>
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
            Embed the <code>name</code> and <code>time</code> props dynamically
            in the JSX.
          </li>
          <li>Ensure the JSX uses semantic HTML tags for a clear structure.</li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">JSX</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Expressions in JSX</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/conditional-rendering"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Embedding Expressions in JSX</span>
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
          JSX allows embedding JavaScript expressions inside curly braces to
          display dynamic content. Let’s break down how{" "}
          <strong>WelcomeMessage</strong> uses this feature.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Embedding Expressions</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use curly braces <code>{`{}`}</code> to embed JavaScript expressions
          in JSX. These expressions can include variables, function calls, or
          calculations.
        </p>

        <h4 className="font-medium">2️⃣ Rendering Dynamic Content</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          In this component, the <code>name</code> and <code>time</code> props
          are embedded to display a personalized message and current time.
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
            Keep embedded expressions concise for better readability.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Use helper functions for complex calculations to keep JSX clean.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to use curly braces around expressions, leading to syntax
            errors.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Trying to embed statements (e.g., loops or conditionals) instead of
            expressions.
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
    visibleFiles: ["/HelloReact.js"],
    activeFile: "/HelloReact.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
