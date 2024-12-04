// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import DynamicErrorMessages from './dynamic-error-messages';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-blue-200">
      <h1 className="text-2xl font-bold mb-4">Dynamic Error Messages</h1>
      <DynamicErrorMessages />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import DynamicErrorMessages from './dynamic-error-messages';

describe('Dynamic Error Messages', () => {
  test('displays an error message for empty input', () => {
    render(<DynamicErrorMessages />);
    const input = screen.getByPlaceholderText('Enter your name');
    fireEvent.change(input, { target: { value: '' } });
    expect(screen.getByText(/name is required/i)).toBeInTheDocument();
  });

  test('removes error message for valid input', () => {
    render(<DynamicErrorMessages />);
    const input = screen.getByPlaceholderText('Enter your name');
    fireEvent.change(input, { target: { value: 'John' } });
    expect(screen.queryByText(/name is required/i)).not.toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const DynamicErrorMessages = () => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const value = e.target.value;
    setName(value);
    if (!value.trim()) {
      setError('Name is required.');
    } else {
      setError('');
    }
  };

  return (
    <div className="p-4 bg-white rounded shadow-md">
      <form>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={handleChange}
          className="block w-full p-2 mb-2 border border-gray-300 rounded"
        />
        {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
      </form>
    </div>
  );
};

export default DynamicErrorMessages;
`;

const starterCode = `import React, { useState } from 'react';

const DynamicErrorMessages = () => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const value = e.target.value;
    setName(value);
    // TODO: Add logic to set an error message if the input is empty
  };

  return (
    <div className="p-4 bg-white rounded shadow-md">
      <form>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={handleChange}
          className="block w-full p-2 mb-2 border border-gray-300 rounded"
        />
        {/* TODO: Display the error message here */}
      </form>
    </div>
  );
};

export default DynamicErrorMessages;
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
          Create a form input that shows dynamic error messages as the user
          types. Display an error when the input is empty and remove it for
          valid entries.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Providing instant feedback for better user experience.</li>
          <li>• Validating form inputs in real-time to prevent errors.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a controlled input field that displays an error message
          dynamically when the input is empty and clears it for valid input.
        </p>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              State Management
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              Validation
            </code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/preserving-and-resetting-state#resetting-a-form-with-a-key"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Forms</span>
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
          Learn how to dynamically show and hide error messages based on user
          input. Here’s a step-by-step breakdown of the solution:
        </p>
      </div>

      {/* Detailed Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Managing State</h4>
        <p className="text-muted-foreground">
          Use <code>useState</code> to manage the input value and error message
          states. The <code>name</code> state stores the input value, while the{" "}
          <code>error</code> state holds the error message.
        </p>

        <h4 className="font-medium">2️⃣ Handling Input Changes</h4>
        <p className="text-muted-foreground">
          The <code>onChange</code> handler updates the <code>name</code> state
          as the user types. It also checks whether the input is empty and sets
          an appropriate error message.
        </p>

        <h4 className="font-medium">3️⃣ Displaying Error Messages</h4>
        <p className="text-muted-foreground">
          Conditionally render the error message when the <code>error</code>{" "}
          state is not empty. Use a red text style to make it stand out.
        </p>
      </div>

      {/* Complete Solution */}
      <div className="space-y-3">
        <h4 className="font-medium">🎨 Complete Solution</h4>
        <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-lg border p-4">
          <code className="text-sm">{solutionCode}</code>
        </pre>
      </div>

      {/* Pro Tips */}
      <div>
        <h4 className="font-medium">💡 Pro Tips</h4>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>
            • Use <code>trim()</code> to remove extra spaces from input values.
          </li>
          <li>• Add multiple validation rules for a more robust form.</li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Forgetting to clear the error message for valid input.</li>
          <li>• Not handling spaces-only input cases.</li>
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
    "/dynamic-error-messages.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/dynamic-error-messages.js"],
    activeFile: "/dynamic-error-messages.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
