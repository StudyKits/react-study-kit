// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import Clock from './use-effect-clock';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-100 to-purple-200">
      <h1 className="text-2xl font-bold mb-4">Clock with useEffect</h1>
      <Clock />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Clock from './use-effect-clock';

describe('Clock Component', () => {
  test('displays and updates the current time', async () => {
    render(<Clock />);
    const clockElement = screen.getByTestId('clock');
    expect(clockElement).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState, useEffect } from 'react';

const Clock = () => {
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(intervalId); // Cleanup the interval on component unmount
  }, []);

  return (
    <div className="p-6 bg-white rounded shadow-md text-center">
      <h2 className="text-xl font-bold text-gray-700 mb-4">Current Time</h2>
      <p data-testid="clock" className="text-lg text-gray-800">{currentTime}</p>
    </div>
  );
};

export default Clock;
`;

const starterCode = `import React, { useState, useEffect } from 'react';

const Clock = () => {
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    // TODO: Update the currentTime state every second
  }, []);

  return (
    <div className="p-6 bg-white rounded shadow-md text-center">
      <h2 className="text-xl font-bold text-gray-700 mb-4">Current Time</h2>
      <p data-testid="clock" className="text-lg text-gray-800">{currentTime}</p>
    </div>
  );
};

export default Clock;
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
          Learn how to use the <code>useEffect</code> hook in React to handle
          side effects. Build a clock that updates the displayed time every
          second.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Building real-time applications with live updates.</li>
          <li>• Understanding how to handle side effects in React.</li>
          <li>• Managing intervals or time-based updates in apps.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a <strong>clock component</strong> that updates the
          displayed time every second using the <code>useEffect</code> hook.
        </p>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              useEffect
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              useState
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              Cleanup Functions
            </code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/adding-interactivity#effect-hooks"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Effect Hooks</span>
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
          Learn how to use the <code>useEffect</code> hook to update the current
          time every second. This example demonstrates handling side effects and
          cleaning up intervals in React.
        </p>
      </div>

      {/* Step Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Initialize State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the <code>useState</code> hook to create a state variable for the
          current time. Initialize it with the current time using JavaScript’s{" "}
          <code>new Date().toLocaleTimeString()</code>.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Setup an Interval</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the <code>useEffect</code> hook to set up an interval that updates
          the state every second. The interval should call <code>setState</code>{" "}
          with the new time.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">3️⃣ Cleanup the Interval</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Ensure proper cleanup by returning a function in{" "}
          <code>useEffect</code> that clears the interval using{" "}
          <code>clearInterval</code>. This prevents memory leaks.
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

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 list-disc text-muted-foreground">
          <li>• Forgetting to clear the interval in the cleanup function.</li>
          <li>
            • Not using the correct dependency array in <code>useEffect</code>.
          </li>
          <li>
            • Updating the state directly instead of using <code>setState</code>
            .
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
    "/use-effect-clock.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/use-effect-clock.js"],
    activeFile: "/use-effect-clock.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
