// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React, { useRef } from 'react';
import ImperativeHandleExample from './imperative-handle';

const App = () => {
  const childRef = useRef();

  const handleClick = () => {
    if (childRef.current) {
      childRef.current.focusInput();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-blue-200">
      <h1 className="text-2xl font-bold mb-6">useImperativeHandle Example</h1>
      <ImperativeHandleExample ref={childRef} />
      <button
        onClick={handleClick}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded shadow hover:bg-blue-600"
      >
        Focus Input from Parent
      </button>
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

describe('useImperativeHandle Challenge', () => {
  test('focuses input field when button is clicked', () => {
    render(<App />);
    const button = screen.getByText(/Focus Input from Parent/i);
    fireEvent.click(button);

    const input = screen.getByPlaceholderText(/Type something/i);
    expect(document.activeElement).toBe(input);
  });
});
`;

const solutionCode = `import React, { useRef, useImperativeHandle, forwardRef } from 'react';

const ImperativeHandleExample = forwardRef((props, ref) => {
  const inputRef = useRef();

  useImperativeHandle(ref, () => ({
    focusInput: () => {
      inputRef.current.focus();
    },
  }));

  return (
    <div className="p-4 bg-white rounded shadow">
      <input
        ref={inputRef}
        type="text"
        placeholder="Type something"
        className="w-full p-2 border rounded"
      />
    </div>
  );
});

export default ImperativeHandleExample;
`;

const starterCode = `import React, { useRef, useImperativeHandle, forwardRef } from 'react';

const ImperativeHandleExample = forwardRef((props, ref) => {
  const inputRef = useRef();

  useImperativeHandle(ref, () => ({
    // TODO: Expose the "focusInput" function to the parent
  }));

  return (
    <div className="p-4 bg-white rounded shadow">
      <input
        ref={inputRef}
        type="text"
        placeholder="Type something"
        className="w-full p-2 border rounded"
      />
    </div>
  );
});

export default ImperativeHandleExample;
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
          Learn to use <code>useImperativeHandle</code> to expose methods from a
          child component, allowing the parent to control child functionality.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Building reusable input components with focus management.</li>
          <li>• Controlling modals or dialogs from parent components.</li>
          <li>
            • Managing custom animations or actions triggered from the parent.
          </li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement <code>useImperativeHandle</code> in the child component to
          expose a <code>focusInput</code> method that allows the parent to
          focus the input field dynamically.
        </p>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              useImperativeHandle
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">useRef</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/reference/react/useImperativeHandle"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: useImperativeHandle</span>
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
          Learn to use <code>useImperativeHandle</code> to expose methods like{" "}
          <code>focusInput</code> from a child component to the parent, enabling
          fine-grained control over the child&apos;s behavior.
        </p>
      </div>

      {/* Step Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Create a Ref in the Parent</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useRef</code> in the parent component to hold a reference to
          the child. Pass this reference to the child using React&apos;s{" "}
          <code>ref</code> prop.
        </p>

        <h4 className="font-medium">2️⃣ Implement useImperativeHandle</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          In the child component, use <code>useImperativeHandle</code> to expose
          specific methods or properties (e.g., <code>focusInput</code>) to the
          parent.
        </p>

        <h4 className="font-medium">3️⃣ Use the Exposed Method in the Parent</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          In the parent, invoke the exposed method (e.g.,{" "}
          <code>focusInput</code>) on the child&apos;s reference.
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
        <h4 className="font-medium">🌟 Pro Tips</h4>
        <ul className="ml-4 list-disc text-muted-foreground">
          <li>
            • Avoid overusing <code>useImperativeHandle</code>; prefer props for
            data flow.
          </li>
          <li>• Ensure the child&apos;s functionality is encapsulated.</li>
          <li>
            • Use <code>forwardRef</code> to enable ref passing.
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
    "/imperative-handle.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/imperative-handle.js"],
    activeFile: "/imperative-handle.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
