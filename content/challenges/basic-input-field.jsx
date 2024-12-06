// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import BasicInputField from './BasicInputField';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-green-200">
      <BasicInputField />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import BasicInputField from './BasicInputField';

describe('BasicInputField Component', () => {
  test('updates state as the user types', () => {
    render(<BasicInputField />);
    const input = screen.getByRole('textbox');
    const display = screen.getByTestId('display');

    // Initial state
    expect(input.value).toBe('');
    expect(display).toHaveTextContent('You typed: ');

    // Type into the input field
    fireEvent.change(input, { target: { value: 'Hello, React!' } });
    expect(input.value).toBe('Hello, React!');
    expect(display).toHaveTextContent('You typed: Hello, React!');
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const BasicInputField = () => {
  const [value, setValue] = useState('');

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  return (
    <div className="flex flex-col items-center space-y-4 p-4">
      <h1 className="text-2xl font-bold">Basic Input Field</h1>
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="Type something..."
        className="border p-2 rounded w-64"
      />
      <p data-testid="display" className="text-gray-600">
        You typed: {value}
      </p>
    </div>
  );
};

export default BasicInputField;
`;

const starterCode = `import React, { useState } from 'react';

const BasicInputField = () => {
  const [value, setValue] = useState(''); // State to track input value

  const handleChange = (e) => {
    // TODO: Update state with the new input value
  };

  return (
    <div className="flex flex-col items-center space-y-4 p-4">
      <h1 className="text-2xl font-bold">Basic Input Field</h1>
      {/* Input field */}
      <input
        type="text"
        value={value} // TODO: Bind input value to state
        onChange={handleChange} // TODO: Handle input changes
        placeholder="Type something..."
        className="border p-2 rounded w-64"
      />
      {/* Display typed value */}
      <p data-testid="display" className="text-gray-600">
        You typed: {value}
      </p>
    </div>
  );
};

export default BasicInputField;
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
          Create a controlled input field that updates its state dynamically as
          the user types.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Search bars that display results dynamically.</li>
          <li>• Real-time input validation forms.</li>
          <li>• User feedback forms for live data display.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement the <strong>BasicInputField</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Use <code>useState</code> to manage the input value.
          </li>
          <li>Update state dynamically as the user types.</li>
          <li>Display the current input value below the input field.</li>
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
              Controlled Components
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
          A controlled input field lets you manage its value dynamically through
          React state. Here&apos;s how to build one:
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
            • Use placeholder text to guide the user on input expectations.
          </li>
          <li>• Update state efficiently to avoid performance issues.</li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Watch Out For</h4>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>• Forgetting to bind state to the input value.</li>
          <li>• Not handling onChange events properly.</li>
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
    "/BasicInputField.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/BasicInputField.js", "/App.js"],
    activeFile: "/BasicInputField.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
