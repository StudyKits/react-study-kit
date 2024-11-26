// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import ControlledCheckbox from './ControlledCheckbox';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-green-200">
      <ControlledCheckbox label="Accept Terms and Conditions" />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ControlledCheckbox from './ControlledCheckbox';

describe('ControlledCheckbox Component', () => {
  test('toggles checked state correctly', () => {
    render(<ControlledCheckbox label="Accept Terms and Conditions" />);
    const checkbox = screen.getByRole('checkbox');
    const label = screen.getByLabelText(/accept terms and conditions/i);

    // Initial state
    expect(checkbox).not.toBeChecked();

    // Check the checkbox
    fireEvent.click(label);
    expect(checkbox).toBeChecked();

    // Uncheck the checkbox
    fireEvent.click(label);
    expect(checkbox).not.toBeChecked();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const ControlledCheckbox = ({ label }) => {
  const [isChecked, setIsChecked] = useState(false);

  const handleChange = () => {
    setIsChecked((prev) => !prev);
  };

  return (
    <div className="flex items-center space-x-3">
      <input
        type="checkbox"
        id="controlled-checkbox"
        checked={isChecked}
        onChange={handleChange}
        className="w-4 h-4"
      />
      <label htmlFor="controlled-checkbox" className="text-gray-800">
        {label}
      </label>
    </div>
  );
};

export default ControlledCheckbox;
`;

const starterCode = `import React, { useState } from 'react';

const ControlledCheckbox = ({ label }) => {
  const [isChecked, setIsChecked] = useState(false); // State to manage checkbox

  const handleChange = () => {
    // TODO: Toggle the isChecked state
  };

  return (
    <div className="flex items-center space-x-3">
      {/* Checkbox Input */}
      <input
        type="checkbox"
        id="controlled-checkbox"
        checked={isChecked} // TODO: Bind to isChecked state
        onChange={handleChange} // TODO: Handle changes
        className="w-4 h-4"
      />
      {/* Label */}
      <label htmlFor="controlled-checkbox" className="text-gray-800">
        {label}
      </label>
    </div>
  );
};

export default ControlledCheckbox;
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
          Manage the checked state of a checkbox using React state.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>
            • Forms that require user consent (e.g., terms and conditions).
          </li>
          <li>• Feature toggles or settings panels.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement the <strong>ControlledCheckbox</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Use <code>useState</code> to manage the checkbox state.
          </li>
          <li>
            Toggle the checked state when the checkbox or label is clicked.
          </li>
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
          A controlled checkbox is one where React state determines whether the
          checkbox is checked or not. Here’s how to build one:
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
            • Use labels with <code>htmlFor</code> for better accessibility.
          </li>
          <li>
            • Keep the state logic simple to avoid unnecessary complexity.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Watch Out For</h4>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>• Forgetting to bind the state to the checkbox input.</li>
          <li>• Not toggling the state when the label is clicked.</li>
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
    "/ControlledCheckbox.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/ControlledCheckbox.js"],
    activeFile: "/ControlledCheckbox.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
