// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import ClickCounter from './ClickCounter';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-yellow-100 to-orange-200">
      <ClickCounter />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ClickCounter from './ClickCounter';

describe('ClickCounter Component', () => {
  test('increments the count when button is clicked', () => {
    render(<ClickCounter />);
    const button = screen.getByText(/Count: 0/);
    fireEvent.click(button);
    expect(button).toHaveTextContent('Count: 1');
    fireEvent.click(button);
    expect(button).toHaveTextContent('Count: 2');
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const ClickCounter = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <button
      onClick={handleClick}
      className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow-md transition duration-300"
    >
      Count: {count}
    </button>
  );
};

export default ClickCounter;
`;

const starterCode = `import React, { useState } from 'react';

// ClickCounter Component
const ClickCounter = () => {
  // Step 1: Initialize state for the count
  const [count, setCount] = useState(0);

  // Step 2: Implement the handleClick function to increment the count

  return (
    // Step 3: Add an onClick handler to the button
    <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow-md transition duration-300">
      Count: {count}
    </button>
  );
};

export default ClickCounter;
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
          Learn how to handle events in React using the <code>onClick</code>{" "}
          prop. Create a <strong>ClickCounter</strong> component that increments
          a counter when clicked.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>
            • Handling user interactions like clicks, form submissions, or hover
            events.
          </li>
          <li>• Creating interactive and dynamic components.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>ClickCounter</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Initialize a <code>count</code> state variable using{" "}
            <code>useState</code>.
          </li>
          <li>
            Implement a <code>handleClick</code> function to increment the
            count.
          </li>
          <li>
            Attach the <code>handleClick</code> function to the button&apos;s{" "}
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
            <code className="px-1 py-0.5 text-sm">useState</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Event Handling</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/responding-to-events"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Responding to Events</span>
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
          Event handling is one of the core features of React. Let’s walk
          through how the <strong>ClickCounter</strong> component uses an{" "}
          <code>onClick</code> event to update its state.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Setting Up State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          The <code>useState</code> hook creates a <code>count</code> state
          variable and a corresponding <code>setCount</code> function to update
          its value.
        </p>

        <h4 className="font-medium">2️⃣ Handling Events</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          The <code>onClick</code> event prop listens for user clicks and calls
          the <code>handleClick</code> function. Inside the function,{" "}
          <code>setCount</code> increments the current count.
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
            Use event handlers to make your components interactive and engaging.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Name your event handlers clearly to make your code easy to
            understand (e.g., <code>handleClick</code>).
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to wrap the function call in <code>
              onClick
            </code> (e.g., <code>onClick={handleClick}</code>).
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Mutating state directly instead of using the setter function (e.g.,{" "}
            <code>count++</code> instead of <code>setCount</code>).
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
    "/ClickCounter.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/ClickCounter.js", "/App.js"],
    activeFile: "/ClickCounter.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
