// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import FocusForm from './focus-management';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-100 to-pink-200">
      <h1 className="text-2xl font-bold mb-4">Focus Management</h1>
      <FocusForm />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import FocusForm from './focus-management';

describe('Focus Management', () => {
  test('focuses on the next input when Enter is pressed', () => {
    render(<FocusForm />);
    const firstInput = screen.getByPlaceholderText('Field 1');
    const secondInput = screen.getByPlaceholderText('Field 2');

    fireEvent.keyDown(firstInput, { key: 'Enter', code: 'Enter' });
    expect(secondInput).toHaveFocus();
  });
});
`;

const solutionCode = `import React, { useRef } from 'react';

const FocusForm = () => {
  const inputRefs = [useRef(null), useRef(null), useRef(null)];

  const handleKeyDown = (event, index) => {
    if (event.key === 'Enter' && inputRefs[index + 1]) {
      inputRefs[index + 1].current.focus();
    }
  };

  return (
    <form className="flex flex-col gap-4">
      {['Field 1', 'Field 2', 'Field 3'].map((placeholder, index) => (
        <input
          key={index}
          ref={inputRefs[index]}
          type="text"
          placeholder={placeholder}
          className="p-2 border border-gray-300 rounded"
          onKeyDown={(event) => handleKeyDown(event, index)}
        />
      ))}
    </form>
  );
};

export default FocusForm;
`;

const starterCode = `import React, { useRef } from 'react';

const FocusForm = () => {
  // Step 1: Create an array of refs for each input field
  const inputRefs = [useRef(null), useRef(null), useRef(null)];

  // Step 2: Implement the function to handle key press and manage focus
  const handleKeyDown = (event, index) => {
    // TODO: If the Enter key is pressed, move focus to the next input
  };

  return (
    <form className="flex flex-col gap-4">
      {['Field 1', 'Field 2', 'Field 3'].map((placeholder, index) => (
        <input
          key={index}
          ref={inputRefs[index]}
          type="text"
          placeholder={placeholder}
          className="p-2 border border-gray-300 rounded"
          // TODO: Attach the keydown handler here
        />
      ))}
    </form>
  );
};

export default FocusForm;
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
          Build a form with multiple input fields that automatically focuses on
          the next field when the Enter key is pressed.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Simplifying navigation in multi-field forms.</li>
          <li>• Enhancing user experience for quick data entry.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Create a form with three input fields. When a user presses Enter in
          one field, the focus should move to the next field. Use refs to manage
          focus.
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
              Keyboard Events
            </code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/reference/react/useRef"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: useRef</span>
          </a>
          <a
            href="https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• MDN: KeyboardEvent</span>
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
          Learn how to use the <code>useRef</code> hook to manage focus for
          multiple input fields dynamically.
        </p>
      </div>

      {/* Detailed Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Understanding Refs</h4>
        <p className="text-muted-foreground">
          Refs allow us to directly interact with DOM elements in React. Here,
          we create an array of refs, each assigned to an input field.
        </p>

        <h4 className="font-medium">2️⃣ Handling Key Events</h4>
        <p className="text-muted-foreground">
          By listening to the <code>onKeyDown</code> event, we detect when the
          Enter key is pressed and use refs to shift the focus to the next
          field.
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
          <li>• Ensure the input fields are properly ordered in the DOM.</li>
          <li>
            • Use <code>event.preventDefault()</code> to prevent default
            behavior if necessary.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Forgetting to initialize refs properly.</li>
          <li>• Not handling edge cases for the last input field.</li>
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
    "/focus-management.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/focus-management.js"],
    activeFile: "/focus-management.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
