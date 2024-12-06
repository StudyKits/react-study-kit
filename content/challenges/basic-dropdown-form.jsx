// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import BasicDropdownForm from './basic-dropdown-form';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-blue-200">
      <h1 className="text-2xl font-bold mb-4">Basic Dropdown Form</h1>
      <BasicDropdownForm />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import BasicDropdownForm from './basic-dropdown-form';

describe('BasicDropdownForm Component', () => {
  test('updates state when a dropdown option is selected', () => {
    render(<BasicDropdownForm />);
    const dropdown = screen.getByLabelText(/choose an option/i);

    fireEvent.change(dropdown, { target: { value: 'Option 2' } });
    expect(dropdown.value).toBe('Option 2');
  });

  test('displays the selected option', () => {
    render(<BasicDropdownForm />);
    const dropdown = screen.getByLabelText(/choose an option/i);
    const submitButton = screen.getByText(/submit/i);

    fireEvent.change(dropdown, { target: { value: 'Option 3' } });
    fireEvent.click(submitButton);

    expect(screen.getByText(/You selected: Option 3/)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const BasicDropdownForm = () => {
  const [selectedOption, setSelectedOption] = useState('');

  const handleChange = (e) => {
    setSelectedOption(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(\`You selected: \${selectedOption}\`);
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white rounded shadow-md">
      <div className="mb-4">
        <label htmlFor="dropdown" className="block text-gray-700">
          Choose an option:
        </label>
        <select
          id="dropdown"
          value={selectedOption}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        >
          <option value="">-- Select an option --</option>
          <option value="Option 1">Option 1</option>
          <option value="Option 2">Option 2</option>
          <option value="Option 3">Option 3</option>
        </select>
      </div>
      <button
        type="submit"
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Submit
      </button>
      {selectedOption && (
        <p className="mt-4 text-gray-700">
          You selected: <strong>{selectedOption}</strong>
        </p>
      )}
    </form>
  );
};

export default BasicDropdownForm;
`;

const starterCode = `import React, { useState } from 'react';

const BasicDropdownForm = () => {
  const [selectedOption, setSelectedOption] = useState('');

  const handleChange = (e) => {
    // TODO: Update the selected option in state
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Display the selected option
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white rounded shadow-md">
      <div className="mb-4">
        <label htmlFor="dropdown" className="block text-gray-700">
          Choose an option:
        </label>
        <select
          id="dropdown"
          value={selectedOption}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        >
          <option value="">-- Select an option --</option>
          <option value="Option 1">Option 1</option>
          <option value="Option 2">Option 2</option>
          <option value="Option 3">Option 3</option>
        </select>
      </div>
      <button
        type="submit"
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Submit
      </button>
    </form>
  );
};

export default BasicDropdownForm;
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
          Create a form with a dropdown menu where users can select an option
          and submit their choice.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Forms requiring categorized inputs.</li>
          <li>• Selection menus in applications.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a dropdown menu that allows users to select an option and
          submit their choice. Display the selected option after submission.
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
            href="https://react.dev/reference/react-dom/components#form-components"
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
          Learn how to create and manage a dropdown menu using React state and
          controlled components.
        </p>
      </div>

      {/* Detailed Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Initialize State</h4>
        <p className="text-muted-foreground">
          Use <code>useState</code> to manage the dropdown&apos;s selected
          value. Initialize the state with an empty string to indicate no
          selection.
        </p>

        <h4 className="font-medium">2️⃣ Handle Changes</h4>
        <p className="text-muted-foreground">
          Use the <code>onChange</code> event handler to update the state with
          the value of the selected option.
        </p>

        <h4 className="font-medium">3️⃣ Handle Submission</h4>
        <p className="text-muted-foreground">
          Implement a <code>handleSubmit</code> function to display the selected
          option upon form submission.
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

      {/* Pro Tips */}
      <div className="space-y-3">
        <h4 className="font-medium">💡 Pro Tips</h4>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Provide a default option for clarity.</li>
          <li>• Use accessible labels for better user experience.</li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>
            • Forgetting to bind the <code>value</code> prop to the state.
          </li>
          <li>• Not preventing default form submission behavior.</li>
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
    "/basic-dropdown-form.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/basic-dropdown-form.js", "/App.js"],
    activeFile: "/basic-dropdown-form.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
