// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import WelcomeMessage from './WelcomeMessage';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200 space-y-4">
      <WelcomeMessage isLoggedIn={true} />
      <WelcomeMessage isLoggedIn={false} />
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
  test('renders welcome message for logged-in users', () => {
    render(<WelcomeMessage isLoggedIn={true} />);
    expect(screen.getByText(/Welcome back!/)).toBeInTheDocument();
  });

  test('renders login prompt for guests', () => {
    render(<WelcomeMessage isLoggedIn={false} />);
    expect(screen.getByText(/Please log in./)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React from 'react';

const WelcomeMessage = ({ isLoggedIn }) => {
  return (
    <div className="text-center bg-white p-4 rounded-lg shadow-md border border-gray-300">
      <h1 className="text-2xl font-bold text-gray-800">
        {isLoggedIn ? 'Welcome back!' : 'Please log in.'}
      </h1>
      {isLoggedIn && <p className="text-gray-600">We missed you!</p>}
    </div>
  );
};

export default WelcomeMessage;
`;

const starterCode = `import React from 'react';

// WelcomeMessage Component
const WelcomeMessage = ({ isLoggedIn }) => {
  // TODO: Use conditional rendering to display:
  // - "Welcome back!" if isLoggedIn is true
  // - "Please log in." if isLoggedIn is false
  // - An additional message if the user is logged in
  return <div></div>;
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
          Learn how to conditionally render content in React using the{" "}
          <code>ternary operator</code> and <code>&&</code>. Create a{" "}
          <strong>WelcomeMessage</strong> component that renders different
          messages based on the user&apos;s login status.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Rendering dynamic UI based on user actions or state.</li>
          <li>
            • Simplifying conditional content display without adding multiple
            return statements.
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
            Display <code>Welcome back!</code> if the <code>isLoggedIn</code>{" "}
            prop is <code>true</code>.
          </li>
          <li>
            Display <code>Please log in.</code> if the <code>isLoggedIn</code>{" "}
            prop is <code>false</code>.
          </li>
          <li>
            Use <code>&&</code> to display an additional message for logged-in
            users.
          </li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Ternary Operator</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">&& (Logical AND)</code>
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
            <span>• React Docs: Conditional Rendering</span>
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
          Conditional rendering in React is useful for displaying dynamic
          content based on props or state. Let’s break down how the{" "}
          <strong>WelcomeMessage</strong> component works.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Using the Ternary Operator</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          The ternary operator evaluates a condition and returns one of two
          values:
          <code>{`condition ? 'valueIfTrue' : 'valueIfFalse'`}</code>. Here, we
          use it to determine the main message based on the{" "}
          <code>isLoggedIn</code> prop.
        </p>

        <h4 className="font-medium">2️⃣ Using Logical AND (&&)</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          The <code>&&</code> operator checks if a condition is true. If it is,
          it evaluates the following expression. We use it to add an extra
          message for logged-in users.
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
            Use conditional rendering to keep your UI concise and relevant.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Avoid nesting too many ternary operators—it can make your code hard
            to read.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to wrap JSX in parentheses when using multi-line
            conditions.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Adding unnecessary else blocks when a single condition is
            sufficient.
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
