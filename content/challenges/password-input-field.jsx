// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import PasswordInputField from './PasswordInputField';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-pink-200">
      <PasswordInputField />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import PasswordInputField from './PasswordInputField';

describe('PasswordInputField Component', () => {
  test('toggles password visibility correctly', () => {
    render(<PasswordInputField />);
    const input = screen.getByPlaceholderText(/enter your password/i);
    const toggleButton = screen.getByRole('button', { name: /show password/i });

    // Initial state
    expect(input).toHaveAttribute('type', 'password');

    // Toggle visibility
    fireEvent.click(toggleButton);
    expect(input).toHaveAttribute('type', 'text');

    // Toggle back
    fireEvent.click(toggleButton);
    expect(input).toHaveAttribute('type', 'password');
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const PasswordInputField = () => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleToggle = () => {
    setShowPassword((prev) => !prev);
  };

  const handleChange = (e) => {
    setPassword(e.target.value);
  };

  return (
    <div className="flex flex-col items-center space-y-4 p-4">
      <h1 className="text-2xl font-bold">Password Input Field</h1>
      <div className="flex items-center space-x-2">
        <input
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={handleChange}
          placeholder="Enter your password"
          className="border p-2 rounded w-64"
        />
        <button
          onClick={handleToggle}
          className="px-4 py-2 text-white bg-blue-500 rounded hover:bg-blue-600"
        >
          {showPassword ? 'Hide Password' : 'Show Password'}
        </button>
      </div>
      <p className="text-gray-600">Password: {password}</p>
    </div>
  );
};

export default PasswordInputField;
`;

const starterCode = `import React, { useState } from 'react';

const PasswordInputField = () => {
  const [password, setPassword] = useState(''); // State to store password
  const [showPassword, setShowPassword] = useState(false); // State to toggle visibility

  const handleToggle = () => {
    // TODO: Toggle the showPassword state
  };

  const handleChange = (e) => {
    // TODO: Update the password state with user input
  };

  return (
    <div className="flex flex-col items-center space-y-4 p-4">
      <h1 className="text-2xl font-bold">Password Input Field</h1>
      <div className="flex items-center space-x-2">
        {/* Input field */}
        <input
          type={showPassword ? 'text' : 'password'} // TODO: Use the showPassword state to toggle type
          value={password}
          onChange={handleChange} // TODO: Handle input changes
          placeholder="Enter your password"
          className="border p-2 rounded w-64"
        />
        {/* Toggle button */}
        <button
          onClick={handleToggle} // TODO: Toggle password visibility
          className="px-4 py-2 text-white bg-blue-500 rounded hover:bg-blue-600"
        >
          {showPassword ? 'Hide Password' : 'Show Password'}
        </button>
      </div>
      {/* Display current password */}
      <p className="text-gray-600">Password: {password}</p>
    </div>
  );
};

export default PasswordInputField;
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
          Build a controlled input field for passwords with a toggle button to
          show or hide the entered password.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Login forms with better UX.</li>
          <li>• Secure password entry with user-friendly toggles.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement the <strong>PasswordInputField</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Use <code>useState</code> to manage the input value and visibility
            toggle.
          </li>
          <li>
            Display the entered password as plain text when the toggle is
            active.
          </li>
          <li>Provide a button to switch between show/hide states.</li>
        </ul>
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
              Event Handlers
            </code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/reference/react/useState"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: useState Hook</span>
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
          A password input with visibility toggle improves UX by letting users
          view their input when needed. Here's how to build one:
        </p>
      </div>

      {/* Complete Solution */}
      <div className="space-y-3">
        <h4 className="font-medium">🎨 Complete Solution</h4>
        <div className="ml-4">
          <pre className="overflow-x-auto whitespace-pre-wrap break-words">
            <code className="text-sm">{solutionCode}</code>
          </pre>
        </div>
      </div>

      {/* Pro Tips */}
      <div>
        <h4 className="font-medium">💡 Pro Tips</h4>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>
            • Use a clear button label to indicate visibility state (e.g., "Show
            Password").
          </li>
          <li>
            • Combine both states (password value and visibility) for better UX.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Watch Out For</h4>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>• Forgetting to reset the state when toggling visibility.</li>
          <li>• Not providing a placeholder for better usability.</li>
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
    "/PasswordInputField.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/PasswordInputField.js"],
    activeFile: "/PasswordInputField.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
