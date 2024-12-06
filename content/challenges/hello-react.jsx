// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import HelloReact from './HelloReact';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-green-200">
      <HelloReact />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import HelloReact from './HelloReact';

describe('HelloReact Component', () => {
  test('renders a greeting message', () => {
    render(<HelloReact />);
    expect(screen.getByText(/Hello, React!/)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React from 'react';

const HelloReact = () => {
  return (
    <div className="text-center bg-white p-4 rounded-lg shadow-md border border-gray-300">
      <h1 className="text-2xl font-bold text-gray-800">Hello, React!</h1>
      <p className="text-gray-600">Welcome to the React world!</p>
    </div>
  );
};

export default HelloReact;
`;

const starterCode = `import React from 'react';

// HelloReact Component
const HelloReact = () => {
  // TODO: Create a greeting message
  // Example: Return a div with "Hello, React!"
  return <div></div>;
};

export default HelloReact;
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
          Let&rsquo;s start simple. Create a <strong>HelloReact</strong>{" "}
          component that introduces you to the basics of React. You&rsquo;ll use
          JSX to display a friendly greeting!
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Understanding how React components work.</li>
          <li>• Learning to use JSX to create UI.</li>
          <li>• Creating the building blocks for React applications.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement the <strong>HelloReact</strong> component to display:
        </p>
        <div className="ml-6 rounded-md p-4 text-sm">
          <code>Hello, React!</code>
        </div>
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
            <code className="px-1 py-0.5 text-sm">React Components</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Getting Started</span>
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
          The <strong>HelloReact</strong> component introduces React basics like
          JSX and components. Let&rsquo;s build it step-by-step.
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
    </div>
  );
};

// ============================================================================
// Challenge Configuration
// ============================================================================

export const challengeConfiguration = {
  files: {
    "/App.test.js": { code: appTestCode, readOnly: true },
    "/App.js": { code: appCode, readOnly: false },
    "/HelloReact.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/HelloReact.js", "/App.js"],
    activeFile: "/HelloReact.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
