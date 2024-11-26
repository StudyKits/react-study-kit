// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import ReadOnlyToggleInput from './ReadOnlyToggleInput';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-blue-300">
      <ReadOnlyToggleInput />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ReadOnlyToggleInput from './ReadOnlyToggleInput';

describe('ReadOnlyToggleInput Component', () => {
  test('toggles the input field between read-only and editable states', () => {
    render(<ReadOnlyToggleInput />);
    const input = screen.getByRole('textbox');
    const toggleButton = screen.getByRole('button', { name: /toggle read-only/i });

    // Initial state
    expect(input).not.toHaveAttribute('readOnly');

    // Toggle to read-only
    fireEvent.click(toggleButton);
    expect(input).toHaveAttribute('readOnly');

    // Toggle back to editable
    fireEvent.click(toggleButton);
    expect(input).not.toHaveAttribute('readOnly');
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const ReadOnlyToggleInput = () => {
  const [isReadOnly, setIsReadOnly] = useState(false);

  const toggleReadOnly = () => {
    setIsReadOnly((prev) => !prev);
  };

  return (
    <div className="w-80 space-y-4 text-center">
      <input
        type="text"
        readOnly={isReadOnly}
        placeholder={isReadOnly ? 'Read-Only Mode' : 'Editable Mode'}
        className="w-full p-2 border rounded"
      />
      <button
        onClick={toggleReadOnly}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Toggle Read-Only
      </button>
    </div>
  );
};

export default ReadOnlyToggleInput;
`;

const starterCode = `import React, { useState } from 'react';

const ReadOnlyToggleInput = () => {
  const [isReadOnly, setIsReadOnly] = useState(false); // Track read-only state

  const toggleReadOnly = () => {
    // TODO: Toggle the isReadOnly state
  };

  return (
    <div className="w-80 space-y-4 text-center">
      <input
        type="text"
        readOnly={isReadOnly} // TODO: Set input to read-only based on state
        placeholder={isReadOnly ? 'Read-Only Mode' : 'Editable Mode'} // TODO: Update placeholder dynamically
        className="w-full p-2 border rounded"
      />
      <button
        onClick={toggleReadOnly} // TODO: Call toggleReadOnly on click
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Toggle Read-Only
      </button>
    </div>
  );
};

export default ReadOnlyToggleInput;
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
          Add a toggle to dynamically switch an input field between editable and
          read-only states.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Enforcing input restrictions in forms.</li>
          <li>• Read-only views for sensitive information.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement the <strong>ReadOnlyToggleInput</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Use <code>useState</code> to manage the read-only state.
          </li>
          <li>Toggle the input field’s read-only attribute dynamically.</li>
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
              Dynamic Attributes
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
          Dynamic attributes like <code>readOnly</code> can enhance form
          functionality. Here’s how to implement it step by step:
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
          <li>• Clearly indicate the current mode (editable or read-only).</li>
          <li>• Use concise and descriptive placeholder text.</li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Watch Out For</h4>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>• Forgetting to handle the toggle state correctly.</li>
          <li>• Not styling the input to indicate read-only mode visually.</li>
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
    "/ReadOnlyToggleInput.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/ReadOnlyToggleInput.js"],
    activeFile: "/ReadOnlyToggleInput.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
