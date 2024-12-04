// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import RequiredCheckbox from './required-checkbox';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-yellow-100 to-red-200">
      <h1 className="text-2xl font-bold mb-4">Required Checkbox</h1>
      <RequiredCheckbox />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import RequiredCheckbox from './required-checkbox';

describe('Required Checkbox', () => {
  test('shows an error if the checkbox is not checked before submitting', () => {
    render(<RequiredCheckbox />);
    const submitButton = screen.getByText(/submit/i);
    fireEvent.click(submitButton);
    expect(screen.getByText(/please agree to the terms and conditions/i)).toBeInTheDocument();
  });

  test('submits successfully when the checkbox is checked', () => {
    render(<RequiredCheckbox />);
    const checkbox = screen.getByLabelText(/i agree/i);
    const submitButton = screen.getByText(/submit/i);
    fireEvent.click(checkbox);
    fireEvent.click(submitButton);
    expect(screen.queryByText(/please agree to the terms and conditions/i)).not.toBeInTheDocument();
    expect(screen.getByText(/form submitted successfully!/i)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const RequiredCheckbox = () => {
  const [isChecked, setIsChecked] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCheckboxChange = () => {
    setIsChecked(!isChecked);
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isChecked) {
      setError('Please agree to the terms and conditions.');
    } else {
      setSubmitted(true);
      setError('');
    }
  };

  return (
    <div className="p-4 bg-white rounded shadow-md">
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={isChecked}
              onChange={handleCheckboxChange}
              className="mr-2"
            />
            I agree to the terms and conditions
          </label>
          {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
        </div>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Submit
        </button>
      </form>
      {submitted && <p className="mt-4 text-green-500">Form submitted successfully!</p>}
    </div>
  );
};

export default RequiredCheckbox;
`;

const starterCode = `import React, { useState } from 'react';

const RequiredCheckbox = () => {
  const [isChecked, setIsChecked] = useState(false);
  const [error, setError] = useState('');

  const handleCheckboxChange = () => {
    // TODO: Update the checkbox state and clear error if any
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Validate the checkbox state before submitting
  };

  return (
    <div className="p-4 bg-white rounded shadow-md">
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={isChecked}
              onChange={handleCheckboxChange}
              className="mr-2"
            />
            I agree to the terms and conditions
          </label>
          {/* TODO: Display error message if checkbox is not checked */}
        </div>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default RequiredCheckbox;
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
          Add a required checkbox to a form. Ensure the form cannot be submitted
          unless the checkbox is checked, and display an appropriate error
          message otherwise.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Enforcing user agreement to terms and conditions.</li>
          <li>• Validating required inputs in forms.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a checkbox that is required to be checked before submitting
          a form. Display an error message if the checkbox is unchecked when
          attempting to submit.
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
          Learn how to implement a required checkbox in a form. Here’s a
          step-by-step breakdown of the solution:
        </p>
      </div>

      {/* Detailed Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Managing State</h4>
        <p className="text-muted-foreground">
          Use <code>useState</code> to manage the checkbox state (
          <code>isChecked</code>) and the error message state (
          <code>error</code>).
        </p>

        <h4 className="font-medium">2️⃣ Validating on Submit</h4>
        <p className="text-muted-foreground">
          In the <code>handleSubmit</code> function, check the value of{" "}
          <code>isChecked</code>. If false, set an error message; otherwise,
          process the form submission.
        </p>

        <h4 className="font-medium">3️⃣ Clearing Errors</h4>
        <p className="text-muted-foreground">
          When the checkbox is toggled, clear any existing error messages.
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
          <li>• Customize the error message for better user experience.</li>
          <li>• Use animations to make error messages more noticeable.</li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>
            • Forgetting to clear error messages when the checkbox is toggled.
          </li>
          <li>• Not preventing the default form submission behavior.</li>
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
    "/required-checkbox.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/required-checkbox.js"],
    activeFile: "/required-checkbox.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
