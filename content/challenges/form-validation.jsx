// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import FormValidation from './form-validation';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-blue-200">
      <h1 className="text-2xl font-bold mb-4">Form Validation with useState</h1>
      <FormValidation />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import FormValidation from './form-validation';

describe('FormValidation Component', () => {
  test('shows error message for invalid input', () => {
    render(<FormValidation />);
    const inputField = screen.getByLabelText(/Name:/i);
    const submitButton = screen.getByText(/Submit/i);

    fireEvent.change(inputField, { target: { value: '' } });
    fireEvent.click(submitButton);

    expect(screen.getByText(/Name is required/)).toBeInTheDocument();
  });

  test('allows submission when input is valid', () => {
    render(<FormValidation />);
    const inputField = screen.getByLabelText(/Name:/i);
    const submitButton = screen.getByText(/Submit/i);

    fireEvent.change(inputField, { target: { value: 'Valid Name' } });
    fireEvent.click(submitButton);

    expect(screen.queryByText(/Name is required/)).not.toBeInTheDocument();
    expect(screen.getByText(/Form submitted successfully/)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const FormValidation = () => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Name is required');
      setSubmitted(false);
    } else {
      setError('');
      setSubmitted(true);
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-sm">
      <form onSubmit={handleSubmit}>
        <label htmlFor="name" className="block mb-2 text-gray-700">
          Name:
        </label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded mb-4"
        />
        {error && <p className="text-red-500 mb-4">{error}</p>}
        {submitted && (
          <p className="text-green-500 mb-4">Form submitted successfully</p>
        )}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default FormValidation;
`;

const starterCode = `import React, { useState } from 'react';

const FormValidation = () => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Validate input and set error message if needed
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-sm">
      <form onSubmit={handleSubmit}>
        <label htmlFor="name" className="block mb-2 text-gray-700">
          Name:
        </label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded mb-4"
        />
        {/* TODO: Display error message dynamically */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default FormValidation;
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
          Create a form that dynamically validates user input using React&apos;s{" "}
          <code>useState</code> hook.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Forms with dynamic validation in web apps.</li>
          <li>• Improving user experience with instant feedback.</li>
          <li>• Validating data before submission to a backend.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a simple form with dynamic validation using{" "}
          <code>useState</code>. Display appropriate messages for errors and
          successful submissions.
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
              Event Handling
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              Conditional Rendering
            </code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/state-and-lifecycle"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: State and Lifecycle</span>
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
          Learn how to build a simple form with validation using{" "}
          <code>useState</code>. This approach provides instant feedback to
          users, improving the form&apos;s usability.
        </p>
      </div>

      {/* Step Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Manage State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useState</code> to manage the input value, error message,
          and submission status. Initialize them to their default values.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Validate Input</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          In the <code>handleSubmit</code> function, check if the input is
          valid. If invalid, update the error state; otherwise, clear the error
          and set the submission status.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">3️⃣ Update UI Dynamically</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use conditional rendering to display error or success messages based
          on the current state.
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
          <li>• Forgetting to prevent the default form submission behavior.</li>
          <li>
            • Not handling cases where the input field is empty or invalid.
          </li>
          <li>• Failing to reset the state after submission.</li>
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
    "/form-validation.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/form-validation.js"],
    activeFile: "/form-validation.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
