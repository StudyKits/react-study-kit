import { PropsFlow } from "../animations/props-flow";

// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import Greeting from './Greeting';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-100 to-pink-200">
      <Greeting name="Alex" timeOfDay="morning" />
      <Greeting name="Taylor" timeOfDay="evening" />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Greeting from './Greeting';

describe('Greeting Component', () => {
  test('renders correct greeting messages based on props', () => {
    const { rerender } = render(<Greeting name="Alex" timeOfDay="morning" />);
    expect(screen.getByText(/Good morning, Alex!/)).toBeInTheDocument();

    rerender(<Greeting name="Taylor" timeOfDay="evening" />);
    expect(screen.getByText(/Good evening, Taylor!/)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React from 'react';

const Greeting = ({ name, timeOfDay }) => {
  return (
    <div className="text-center bg-white p-4 rounded-lg shadow-md border border-gray-300">
      <h1 className="text-2xl font-bold text-gray-800">
        Good {timeOfDay}, {name}!
      </h1>
    </div>
  );
};

export default Greeting;
`;

const starterCode = `import React from 'react';

// Greeting Component
const Greeting = ({ name, timeOfDay }) => {
  // TODO: Replace the placeholder message with a personalized greeting
  // Example: "Good morning, Alex!" or "Good evening, Taylor!"
  return (
    <div className="text-center bg-white p-4 rounded-lg shadow-md border border-gray-300">
      <h1 className="text-2xl font-bold text-gray-800">Hello, World!</h1>
    </div>
  );
};

export default Greeting;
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
          Build a dynamic <strong>Greeting</strong> component that personalizes
          messages using props for user data, such as name and time of day.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Personalized dashboards.</li>
          <li>• Dynamic greetings for user-focused applications.</li>
          <li>• Configurable UI components for better reusability.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Replace the placeholder text in the <strong>Greeting</strong>{" "}
          component with a personalized message like:
        </p>
        <div className="ml-6 rounded-md p-4 text-sm">
          <code>Good morning, Alex!</code>
        </div>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">Props</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              Component Composition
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
          Let&apos;s explore how to implement the Greeting component with props.
        </p>
      </div>

      {/* Visual Props Flow */}
      <PropsFlow />

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Using Props</h4>
        <div className="ml-4 rounded-lg bg-blue-50 p-4">
          <pre className="text-sm">
            <code>{`const Greeting = ({ name, timeOfDay }) => {
  return (
    <h1>Good {timeOfDay}, {name}!</h1>
  );
};`}</code>
          </pre>
          <p className="mt-2 text-sm text-muted-foreground">
            The props <code>name</code> and <code>timeOfDay</code> are
            destructured to create a dynamic greeting.
          </p>
        </div>
      </div>

      {/* Complete Solution */}
      <div className="space-y-3">
        <h4 className="font-medium">🎨 Complete Solution</h4>
        <div className="ml-4">
          <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-lg border bg-muted p-4">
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
    "/App.js": { code: appCode, readOnly: true },
    "/Greeting.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/Greeting.js", "/App.js"],
    activeFile: "/Greeting.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
