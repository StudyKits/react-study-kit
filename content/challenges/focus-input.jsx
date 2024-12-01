// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import FocusInput from './focus-input';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-100 to-purple-200">
      <h1 className="text-2xl font-bold mb-4">Manage Focus with useRef</h1>
      <FocusInput />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import FocusInput from './focus-input';

describe('FocusInput Component', () => {
  test('focuses input field when button is clicked', () => {
    render(<FocusInput />);
    const button = screen.getByText(/Focus Input/i);
    const input = screen.getByPlaceholderText(/Type something.../i);

    expect(input).not.toHaveFocus();
    fireEvent.click(button);
    expect(input).toHaveFocus();
  });
});
`;

const solutionCode = `import React, { useRef } from 'react';

const FocusInput = () => {
  const inputRef = useRef(null);

  const handleFocus = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-sm">
      <label htmlFor="focus-input" className="block mb-2 text-gray-700">
        Input Field:
      </label>
      <input
        id="focus-input"
        ref={inputRef}
        type="text"
        placeholder="Type something..."
        className="w-full p-2 border rounded mb-4"
      />
      <button
        onClick={handleFocus}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Focus Input
      </button>
    </div>
  );
};

export default FocusInput;
`;

const starterCode = `import React, { useRef } from 'react';

const FocusInput = () => {
  const inputRef = useRef(null);

  const handleFocus = () => {
    // TODO: Implement focus logic using inputRef
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-sm">
      <label htmlFor="focus-input" className="block mb-2 text-gray-700">
        Input Field:
      </label>
      <input
        id="focus-input"
        ref={inputRef}
        type="text"
        placeholder="Type something..."
        className="w-full p-2 border rounded mb-4"
      />
      <button
        onClick={handleFocus}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Focus Input
      </button>
    </div>
  );
};

export default FocusInput;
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
          Learn how to manage focus on an input field using React&apos;s
          <code>useRef</code> hook.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Automatically focusing input fields in forms.</li>
          <li>• Enhancing accessibility by managing focus programmatically.</li>
          <li>• Implementing focus management in complex UIs.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a button that programmatically focuses on the input field
          using the <code>useRef</code> hook.
        </p>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">useRef</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              DOM Manipulation
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              Accessibility
            </code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/referencing-values-with-refs"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Referencing Values with Refs</span>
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
          Learn how to manage focus programmatically in React using
          <code>useRef</code>. This method allows you to directly interact with
          DOM elements in a functional component.
        </p>
      </div>

      {/* Step Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Create a Reference</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the <code>useRef</code> hook to create a reference for the input
          field. This reference will give you direct access to the DOM element.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Add Focus Logic</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the <code>current.focus()</code> method of the reference to bring
          focus to the input field programmatically.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">3️⃣ Connect to a Button</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Add an <code>onClick</code> handler to a button that triggers the
          focus logic. This will allow users to focus the input field with a
          click.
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
          <li>• Forgetting to assign the ref to the input element.</li>
          <li>
            • Attempting to access <code>ref.current</code> before the element
            is rendered.
          </li>
          <li>
            • Using <code>useRef</code> for state management instead of
            DOM-related tasks.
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
    "/focus-input.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/focus-input.js"],
    activeFile: "/focus-input.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
