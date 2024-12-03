// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import useFormValidation from './form-validation-hook';

const App = () => {
  const initialValues = { username: '', email: '' };
  const validate = (values) => {
    const errors = {};
    if (!values.username) errors.username = 'Username is required';
    if (!values.email) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(values.email)) {
      errors.email = 'Email address is invalid';
    }
    return errors;
  };

  const { values, errors, handleChange, handleSubmit } = useFormValidation(
    initialValues,
    validate
  );

  const onSubmit = () => {
    alert(JSON.stringify(values, null, 2));
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-blue-200">
      <h1 className="text-2xl font-bold mb-6">Form Handling with Custom Hook</h1>
      <form
        onSubmit={(e) => handleSubmit(e, onSubmit)}
        className="bg-white p-6 rounded shadow-md w-full max-w-sm"
      >
        <div className="mb-4">
          <label htmlFor="username" className="block mb-2 text-gray-700">
            Username:
          </label>
          <input
            type="text"
            id="username"
            name="username"
            value={values.username}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          {errors.username && (
            <p className="text-red-500 text-sm">{errors.username}</p>
          )}
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block mb-2 text-gray-700">
            Email:
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={values.email}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email}</p>
          )}
        </div>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded shadow hover:bg-blue-600"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

describe('Form Handling Hook', () => {
  test('displays validation errors for empty fields', () => {
    render(<App />);
    const submitButton = screen.getByText(/Submit/i);
    fireEvent.click(submitButton);

    expect(screen.getByText(/Username is required/i)).toBeInTheDocument();
    expect(screen.getByText(/Email is required/i)).toBeInTheDocument();
  });

  test('accepts valid input', () => {
    render(<App />);
    const usernameInput = screen.getByLabelText(/Username:/i);
    const emailInput = screen.getByLabelText(/Email:/i);
    const submitButton = screen.getByText(/Submit/i);

    fireEvent.change(usernameInput, { target: { value: 'JohnDoe' } });
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
    fireEvent.click(submitButton);

    expect(screen.queryByText(/Username is required/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Email is required/i)).not.toBeInTheDocument();
  });
});
`;

const solutionCode = `import { useState } from 'react';

const useFormValidation = (initialValues, validate) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prevValues) => ({ ...prevValues, [name]: value }));
  };

  const handleSubmit = (e, onSubmit) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      onSubmit();
    }
  };

  return {
    values,
    errors,
    handleChange,
    handleSubmit,
  };
};

export default useFormValidation;
`;

const starterCode = `import { useState } from 'react';

const useFormValidation = (initialValues, validate) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prevValues) => ({ ...prevValues, [name]: value }));
  };

  const handleSubmit = (e, onSubmit) => {
    e.preventDefault();
    // TODO: Validate the form values and call onSubmit if valid
  };

  return {
    values,
    errors,
    handleChange,
    handleSubmit,
  };
};

export default useFormValidation;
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
          Build a custom hook for handling form state and validation. Use this
          hook to simplify form logic and error management.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Simplify complex form logic in large applications.</li>
          <li>• Reuse form-handling logic across multiple components.</li>
          <li>• Create modular and testable code for forms.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a custom hook called <code>useFormValidation</code> to:
          <ul className="ml-6 list-disc">
            <li>
              • Manage form values using <code>useState</code>.
            </li>
            <li>• Validate form inputs dynamically.</li>
            <li>• Handle form submissions with validation.</li>
          </ul>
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
              Custom Hooks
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
            <span>• React Docs: useState</span>
          </a>
          <a
            href="https://react.dev/reference/react/hooks#custom-hooks"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Custom Hooks</span>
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
          Learn how to build a reusable <code>useFormValidation</code> hook to
          manage form state and handle validation logic.
        </p>
      </div>

      {/* Step Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Initialize State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useState</code> to create state variables for form values
          and errors. These will dynamically update as the user interacts with
          the form.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Handle Input Changes</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Create a <code>handleChange</code> function that updates the form
          values based on user input. Ensure the state is updated in a
          controlled way.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">3️⃣ Validate Inputs</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use a validation function to check the form values. Update the
          <code>errors</code> state with any validation errors.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">4️⃣ Handle Submissions</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Create a <code>handleSubmit</code> function that validates the form
          and calls a callback if the inputs are valid.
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
      <div>
        <h4 className="font-medium">💡 Pro Tips</h4>
        <ul className="ml-4 list-disc text-muted-foreground">
          <li>
            • Keep the validation function modular so it can be reused across
            forms.
          </li>
          <li>
            • Use the custom hook to simplify logic in forms with many fields.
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
    "/form-validation-hook.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/form-validation-hook.js"],
    activeFile: "/form-validation-hook.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
