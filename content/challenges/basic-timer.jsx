// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import BasicTimer from './basic-timer';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-teal-100 to-blue-200">
      <h1 className="text-2xl font-bold mb-4">Basic Timer</h1>
      <BasicTimer />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import BasicTimer from './basic-timer';

jest.useFakeTimers();

describe('BasicTimer Component', () => {
  test('increments timer every second', () => {
    render(<BasicTimer />);
    const timerText = screen.getByText(/Timer:/i);

    expect(timerText).toHaveTextContent('Timer: 0s');

    act(() => {
      jest.advanceTimersByTime(3000);
    });

    expect(timerText).toHaveTextContent('Timer: 3s');
  });
});
`;

const solutionCode = `import React, { useState, useEffect } from 'react';

const BasicTimer = () => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prevSeconds) => prevSeconds + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-sm text-center">
      <h2 className="text-lg font-medium mb-2">Timer</h2>
      <p className="text-gray-700 text-xl mb-4">Timer: {seconds}s</p>
    </div>
  );
};

export default BasicTimer;
`;

const starterCode = `import React, { useState, useEffect } from 'react';

const BasicTimer = () => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    // TODO: Set up an interval to update the seconds state every second
    return () => {
      // TODO: Clear the interval to avoid memory leaks
    };
  }, []);

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-sm text-center">
      <h2 className="text-lg font-medium mb-2">Timer</h2>
      <p className="text-gray-700 text-xl mb-4">Timer: {seconds}s</p>
    </div>
  );
};

export default BasicTimer;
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
          Build a simple timer component using React’s <code>useState</code> and{" "}
          <code>useEffect</code> hooks.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Countdown or stopwatch functionality.</li>
          <li>• Timing user actions or events.</li>
          <li>• Displaying session durations in apps.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a timer that increments every second using the{" "}
          <code>useEffect</code> hook.
        </p>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              useState
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              useEffect
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              setInterval
            </code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/state-a-components-memory"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: State and Lifecycle</span>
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
          Build a timer component using <code>useState</code> to manage the
          timer value and <code>useEffect</code> to set up an interval.
        </p>
      </div>

      {/* Step Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Initialize State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the <code>useState</code> hook to create a <code>seconds</code>{" "}
          state variable initialized to <code>0</code>.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Set Up an Interval</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Inside <code>useEffect</code>, use <code>setInterval</code> to update
          the <code>seconds</code> state every second. Don’t forget to return a
          cleanup function to clear the interval when the component unmounts.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">3️⃣ Render the Timer</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Display the current value of the <code>seconds</code> state in the UI.
          The value should update in real time.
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
          <li>• Forgetting to clear the interval, leading to memory leaks.</li>
          <li>• Setting up multiple intervals without proper cleanup.</li>
          <li>
            • Not initializing the <code>seconds</code> state correctly.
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
    "/basic-timer.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/basic-timer.js", "/App.js"],
    activeFile: "/basic-timer.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
