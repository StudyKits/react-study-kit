// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import ControlledSelectDropdown from './ControlledSelectDropdown';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-green-200">
      <ControlledSelectDropdown options={['Option 1', 'Option 2', 'Option 3']} />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ControlledSelectDropdown from './ControlledSelectDropdown';

describe('ControlledSelectDropdown Component', () => {
  test('updates state when a new option is selected', () => {
    render(<ControlledSelectDropdown options={['Option 1', 'Option 2', 'Option 3']} />);
    const select = screen.getByRole('combobox');

    // Initial state
    expect(select.value).toBe('Option 1');

    // Select a different option
    fireEvent.change(select, { target: { value: 'Option 2' } });
    expect(select.value).toBe('Option 2');
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const ControlledSelectDropdown = ({ options }) => {
  const [selectedOption, setSelectedOption] = useState(options[0]);

  const handleChange = (e) => {
    setSelectedOption(e.target.value);
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      <h1 className="text-2xl font-bold">Controlled Select Dropdown</h1>
      <select
        value={selectedOption}
        onChange={handleChange}
        className="border rounded p-2 w-64"
      >
        {options.map((option, index) => (
          <option key={index} value={option}>
            {option}
          </option>
        ))}
      </select>
      <p className="text-gray-600">Selected Option: {selectedOption}</p>
    </div>
  );
};

export default ControlledSelectDropdown;
`;

const starterCode = `import React, { useState } from 'react';

const ControlledSelectDropdown = ({ options }) => {
  const [selectedOption, setSelectedOption] = useState(options[0]); // State to track selected option

  const handleChange = (e) => {
    // TODO: Update the selectedOption state with the new value
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      <h1 className="text-2xl font-bold">Controlled Select Dropdown</h1>
      <select
        value={selectedOption} // TODO: Bind the value to selectedOption
        onChange={handleChange} // TODO: Handle changes to update state
        className="border rounded p-2 w-64"
      >
        {/* Render options dynamically */}
        {options.map((option, index) => (
          <option key={index} value={option}>
            {option}
          </option>
        ))}
      </select>
      <p className="text-gray-600">Selected Option: {selectedOption}</p>
    </div>
  );
};

export default ControlledSelectDropdown;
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
          Build a controlled dropdown menu where the selected value updates the
          state.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• User preference selectors (e.g., language, theme).</li>
          <li>• Filter options in e-commerce platforms.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement the <strong>ControlledSelectDropdown</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Use <code>useState</code> to track the selected option.
          </li>
          <li>Update the state when the user selects a new option.</li>
          <li>Display the currently selected option dynamically.</li>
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
              Dynamic Rendering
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
          Learn how to manage the selected value of a dropdown menu dynamically
          using React state.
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
          <li>• Always initialize the state with a valid default value.</li>
          <li>
            • Dynamically generate dropdown options to simplify scalability.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Watch Out For</h4>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>• Forgetting to bind the value to the state.</li>
          <li>• Not providing a meaningful default option for users.</li>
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
    "/ControlledSelectDropdown.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/ControlledSelectDropdown.js"],
    activeFile: "/ControlledSelectDropdown.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
