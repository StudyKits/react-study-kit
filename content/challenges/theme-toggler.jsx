// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import ThemeToggler from './theme-toggler';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-300">
      <h1 className="text-2xl font-bold mb-4">Theme Toggler</h1>
      <ThemeToggler />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ThemeToggler from './theme-toggler';

describe('ThemeToggler Component', () => {
  test('toggles theme between light and dark', () => {
    render(<ThemeToggler />);
    const toggleButton = screen.getByRole('button');
    expect(screen.getByText(/Current Theme: Light/i)).toBeInTheDocument();
    fireEvent.click(toggleButton);
    expect(screen.getByText(/Current Theme: Dark/i)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const ThemeToggler = () => {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <div
      className={\`p-6 rounded shadow-md w-full max-w-sm transition-colors duration-300 \${theme === 'light' ? 'bg-white text-gray-900' : 'bg-gray-800 text-white'}\`}
    >
      <h2 className="text-lg font-semibold mb-4">Current Theme: {theme === 'light' ? 'Light' : 'Dark'}</h2>
      <button
        onClick={toggleTheme}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus:outline-none"
      >
        Toggle Theme
      </button>
    </div>
  );
};

export default ThemeToggler;
`;

const starterCode = `import React, { useState } from 'react';

const ThemeToggler = () => {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    // TODO: Implement theme toggling logic
  };

  return (
    <div
      className={\`p-6 rounded shadow-md w-full max-w-sm transition-colors duration-300 \${theme === 'light' ? 'bg-white text-gray-900' : 'bg-gray-800 text-white'}\`}
    >
      <h2 className="text-lg font-semibold mb-4">Current Theme: {theme === 'light' ? 'Light' : 'Dark'}</h2>
      <button
        onClick={toggleTheme}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus:outline-none"
      >
        Toggle Theme
      </button>
    </div>
  );
};

export default ThemeToggler;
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
          Learn how to toggle themes dynamically using the <code>useState</code>{" "}
          hook. Build a simple light/dark theme toggler.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Adding theme toggling to websites and applications.</li>
          <li>• Understanding how to conditionally render styles.</li>
          <li>• Managing user preferences with React state.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a <strong>ThemeToggler</strong> component that toggles
          between light and dark themes using React&apos;s <code>useState</code>
          .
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
              Conditional Styling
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
            <span>• React Docs: Managing State</span>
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
          Learn how to use the <code>useState</code> hook to toggle between
          light and dark themes.
        </p>
      </div>

      {/* Step Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Initialize State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the <code>useState</code> hook to create a state variable named{" "}
          <code>theme</code>. Initialize it with <code>&apos;light&apos;</code>.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Create the Toggling Logic</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Write a function <code>toggleTheme</code> that switches the value of{" "}
          <code>theme</code>
          between <code>&apos;light&apos;</code> and{" "}
          <code>&apos;dark&apos;</code>.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">3️⃣ Apply Conditional Styling</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the <code>theme</code> state to apply different background and
          text colors dynamically.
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
          <li>• Forgetting to use conditional classes for styling.</li>
          <li>
            • Not toggling the state correctly in <code>setTheme</code>.
          </li>
          <li>• Applying the same styles for both themes.</li>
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
    "/theme-toggler.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/theme-toggler.js"],
    activeFile: "/theme-toggler.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
