// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import ToggleTheme from './ToggleTheme';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <ToggleTheme />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ToggleTheme from './ToggleTheme';

describe('ToggleTheme Component', () => {
  test('toggles between light and dark themes', () => {
    render(<ToggleTheme />);
    const button = screen.getByText(/Switch to Dark Mode/);
    const body = document.body;

    fireEvent.click(button);
    expect(body.classList.contains('dark')).toBe(true);

    fireEvent.click(screen.getByText(/Switch to Light Mode/));
    expect(body.classList.contains('dark')).toBe(false);
  });
});
`;

const solutionCode = `import React, { useState, useEffect } from 'react';

const ToggleTheme = () => {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => setIsDark(!isDark);

  useEffect(() => {
    document.body.classList.toggle('dark', isDark);
  }, [isDark]);

  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md text-center border border-gray-300 dark:border-gray-600">
      <p className="text-gray-800 dark:text-gray-200 font-medium">
        {isDark ? 'Dark Mode' : 'Light Mode'}
      </p>
      <button
        onClick={toggleTheme}
        className="mt-4 px-4 py-2 bg-blue-500 dark:bg-blue-600 text-white rounded hover:bg-blue-600 dark:hover:bg-blue-700"
      >
        {isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      </button>
    </div>
  );
};

export default ToggleTheme;
`;

const starterCode = `import React, { useState, useEffect } from 'react';

// ToggleTheme Component
const ToggleTheme = () => {
  // Step 1: Set up state to track the theme (light/dark)
  const [isDark, setIsDark] = useState(false);

  // TODO: Add a function to toggle the theme

  // TODO: Use useEffect to apply the theme class to the body element

  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md text-center border border-gray-300 dark:border-gray-600">
      <p className="text-gray-800 dark:text-gray-200 font-medium">
        {/* Display current theme */}
      </p>
      <button
        onClick={() => {}}
        className="mt-4 px-4 py-2 bg-blue-500 dark:bg-blue-600 text-white rounded hover:bg-blue-600 dark:hover:bg-blue-700"
      >
        {/* Update button text */}
      </button>
    </div>
  );
};

export default ToggleTheme;
`;

const tailwindCode = `module.exports = {
  content: [],
  darkMode: 'class', // Enable dark mode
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
          Learn how to toggle between light and dark themes using the{" "}
          <code>useState</code> hook. Update the <strong>ToggleTheme</strong>{" "}
          component to switch the theme dynamically and reflect it in the UI.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Implementing dark mode in modern applications.</li>
          <li>• Allowing users to customize their viewing preferences.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>ToggleTheme</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Use <code>useState</code> to track whether the theme is light or
            dark.
          </li>
          <li>
            Apply a class to the <code>body</code> element to reflect the theme.
          </li>
          <li>Display the current theme and provide a button to toggle it.</li>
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
            <code className="px-1 py-0.5 text-sm">useEffect</code>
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
            <span>• React Docs: State</span>
          </a>
          <a
            href="https://react.dev/learn/lifecycle-of-reactive-components"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Effects</span>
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
          Managing themes in React involves toggling a class on the{" "}
          <code>body</code> element using the <code>useState</code> and{" "}
          <code>useEffect</code> hooks. Let’s explore how{" "}
          <strong>ToggleTheme</strong> works.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Setting Up State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useState</code> to track whether the theme is light or dark:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const [isDark, setIsDark] = useState(false);`}</code>
        </div>

        <h4 className="font-medium">2️⃣ Applying Theme with useEffect</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useEffect</code> to add or remove the "dark" class on the{" "}
          <code>body</code> element whenever the state changes:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`useEffect(() => {
  document.body.classList.toggle('dark', isDark);
}, [isDark]);`}</code>
        </div>

        <h4 className="font-medium">3️⃣ Updating State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Toggle the theme state with a button click:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const toggleTheme = () => setIsDark(!isDark);`}</code>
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
            Store the theme preference in localStorage for persistent themes.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Use Tailwind’s dark mode utility for effortless styling.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to clean up side effects when modifying the{" "}
            <code>body</code> element.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Not handling edge cases for toggling themes properly.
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
    "/ToggleTheme.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/ToggleTheme.js"],
    activeFile: "/ToggleTheme.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
