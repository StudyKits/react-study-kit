// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import CounterButton from './CounterButton';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-yellow-100 to-orange-200">
      <CounterButton />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import CounterButton from './CounterButton';

describe('CounterButton Component', () => {
  test('increments counter on button click', () => {
    render(<CounterButton />);
    const button = screen.getByText(/Clicked 0 times/);
    fireEvent.click(button);
    expect(button).toHaveTextContent(/Clicked 1 times/);
    fireEvent.click(button);
    expect(button).toHaveTextContent(/Clicked 2 times/);
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const CounterButton = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <button
      onClick={handleClick}
      className="px-4 py-2 rounded bg-blue-500 text-white font-semibold hover:bg-blue-600 transition duration-300"
    >
      Clicked {count} times
    </button>
  );
};

export default CounterButton;
`;

const starterCode = `import React, { useState } from 'react';

// CounterButton Component
const CounterButton = () => {
  const [count, setCount] = useState(0);

  // TODO: Add an onClick event handler to increment the count
  return (
    <button className="px-4 py-2 rounded bg-blue-500 text-white font-semibold hover:bg-blue-600 transition duration-300">
      Clicked {count} times
    </button>
  );
};

export default CounterButton;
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
          Learn how to handle user interactions in JSX using event handlers like{" "}
          <code>onClick</code>. Create a <strong>CounterButton</strong>{" "}
          component that increments a counter when clicked.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>
            • Handling user interactions like clicks, hovers, or form
            submissions.
          </li>
          <li>
            • Building interactive components like buttons, toggles, and
            sliders.
          </li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>CounterButton</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Add an <code>onClick</code> event handler to the button.
          </li>
          <li>Update the counter state when the button is clicked.</li>
          <li>
            Display the updated counter value dynamically in the button text.
          </li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Event Handlers</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">onClick</code>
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
            <span>• React Docs: Handling Events</span>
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
          Event handling in JSX allows components to respond to user
          interactions. Let’s break down how <strong>CounterButton</strong>{" "}
          implements this functionality.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Using Event Handlers</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          JSX uses camelCase for event handler names, such as{" "}
          <code>onClick</code>. These handlers take a function as their value,
          which executes when the event occurs.
        </p>

        <h4 className="font-medium">2️⃣ Updating State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          In this component, clicking the button triggers the{" "}
          <code>handleClick</code> function, which increments the counter using{" "}
          <code>setCount</code>.
        </p>

        <h4 className="font-medium">3️⃣ Dynamically Updating Content</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          The counter value is dynamically displayed within the button text by
          embedding the <code>count</code> state variable in JSX.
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
            Use descriptive function names for event handlers, like{" "}
            <code>handleClick</code>.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Inline event handlers can work, but external functions improve
            readability.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to bind event handlers in class components (not
            applicable in function components).
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Over-complicating handlers with unrelated logic.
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
    "/CounterButton.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/CounterButton.js"],
    activeFile: "/CounterButton.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
