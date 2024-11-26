// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import StatusMessage from './StatusMessage';

const App = () => {
  const isLoggedIn = true;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-yellow-100 to-orange-200">
      <StatusMessage isLoggedIn={isLoggedIn} />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import StatusMessage from './StatusMessage';

describe('StatusMessage Component', () => {
  test('renders logged-in message', () => {
    render(<StatusMessage isLoggedIn={true} />);
    expect(screen.getByText(/Welcome back!/)).toBeInTheDocument();
  });

  test('renders logged-out message', () => {
    render(<StatusMessage isLoggedIn={false} />);
    expect(screen.getByText(/Please log in./)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React from 'react';

const StatusMessage = ({ isLoggedIn }) => {
  return (
    <div className="p-6 bg-white rounded-lg shadow-md border border-gray-300 text-center">
      <h1 className="text-xl font-bold text-gray-800">
        {isLoggedIn ? 'Welcome back!' : 'Please log in.'}
      </h1>
    </div>
  );
};

export default StatusMessage;
`;

const starterCode = `import React from 'react';

// StatusMessage Component
const StatusMessage = ({ isLoggedIn }) => {
  // TODO: Use a conditional expression to display either "Welcome back!" or "Please log in."
  return (
    <div className="p-6 bg-white rounded-lg shadow-md border border-gray-300 text-center">
      <h1 className="text-xl font-bold text-gray-800">Status Message</h1>
    </div>
  );
};

export default StatusMessage;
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
          Learn how to conditionally render content in JSX using logical
          expressions. Create a <strong>StatusMessage</strong> component that
          displays a personalized message based on the user's login status.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>
            • Displaying different UI elements based on user authentication.
          </li>
          <li>• Showing dynamic content like success or error messages.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>StatusMessage</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>Render "Welcome back!" if the user is logged in.</li>
          <li>Render "Please log in." if the user is not logged in.</li>
          <li>Use a conditional expression inside the JSX to achieve this.</li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Conditional Rendering</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">JSX Logic</code>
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
          Conditional rendering in JSX allows components to display different
          elements based on logic. Let’s explore how{" "}
          <strong>StatusMessage</strong> uses this feature.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Using Conditional Expressions</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          The ternary operator <code>condition ? trueCase : falseCase</code> is
          a concise way to handle conditional rendering. In this example, it
          switches between "Welcome back!" and "Please log in."
        </p>

        <h4 className="font-medium">2️⃣ Embedding Logic in JSX</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          JSX allows embedding expressions like conditionals within curly braces{" "}
          <code>{`{}`}</code>. This makes rendering dynamic content seamless and
          declarative.
        </p>

        <h4 className="font-medium">3️⃣ Optimizing Readability</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          For complex logic, consider extracting conditions into helper
          functions to keep JSX clean and easy to maintain.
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
            Use short-circuiting (<code>condition && element</code>) for simpler
            conditions.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Combine conditional rendering with animations for better UX.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Overcomplicating JSX with nested ternary operators.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to handle all possible conditions, leading to UI
            inconsistencies.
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
    "/StatusMessage.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/StatusMessage.js"],
    activeFile: "/StatusMessage.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
