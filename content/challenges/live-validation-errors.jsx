// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import LiveValidationForm from './live-validation-errors';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200">
      <h1 className="text-2xl font-bold mb-4">Form with Live Validation</h1>
      <LiveValidationForm />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import LiveValidationForm from './live-validation-errors';

describe('LiveValidationForm Component', () => {
  test('shows error messages dynamically as user types', () => {
    render(<LiveValidationForm />);
    const emailInput = screen.getByLabelText(/Email:/i);

    fireEvent.change(emailInput, { target: { value: 'invalid' } });
    expect(screen.getByText(/Invalid email address/)).toBeInTheDocument();

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    expect(screen.queryByText(/Invalid email address/)).not.toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const LiveValidationForm = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({ email: '', password: '' });

  const validateEmail = (email) => {
    return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email) ? '' : 'Invalid email address';
  };

  const validatePassword = (password) => {
    return password.length >= 8 ? '' : 'Password must be at least 8 characters';
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === 'email') {
      setErrors({ ...errors, email: validateEmail(value) });
    } else if (name === 'password') {
      setErrors({ ...errors, password: validatePassword(value) });
    }
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-md">
      <h2 className="text-lg font-bold mb-4">Live Validation Form</h2>
      <div className="mb-4">
        <label htmlFor="email" className="block text-gray-700">
          Email:
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          className="w-full p-2 border rounded"
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
      </div>
      <div className="mb-4">
        <label htmlFor="password" className="block text-gray-700">
          Password:
        </label>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleInputChange}
          className="w-full p-2 border rounded"
        />
        {errors.password && (
          <p className="text-red-500 text-sm">{errors.password}</p>
        )}
      </div>
    </div>
  );
};

export default LiveValidationForm;
`;

const starterCode = `import React, { useState } from 'react';

const LiveValidationForm = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({ email: '', password: '' });

  const validateEmail = (email) => {
    // TODO: Return an error message if the email format is invalid
  };

  const validatePassword = (password) => {
    // TODO: Return an error message if the password is less than 8 characters
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // TODO: Validate fields and update errors state
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-md">
      <h2 className="text-lg font-bold mb-4">Live Validation Form</h2>
      <div className="mb-4">
        <label htmlFor="email" className="block text-gray-700">
          Email:
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          className="w-full p-2 border rounded"
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
      </div>
      <div className="mb-4">
        <label htmlFor="password" className="block text-gray-700">
          Password:
        </label>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleInputChange}
          className="w-full p-2 border rounded"
        />
        {errors.password && (
          <p className="text-red-500 text-sm">{errors.password}</p>
        )}
      </div>
    </div>
  );
};

export default LiveValidationForm;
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
      <div>
        <h3 className="mb-2 font-medium">📝 Description</h3>
        <p className="text-muted-foreground">
          Build a form with live validation, displaying error messages
          dynamically as the user types.
        </p>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Validating login or registration forms in real time.</li>
          <li>• Improving user experience with instant feedback.</li>
        </ul>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a form with controlled components and dynamic validation
          rules that display error messages in real time.
        </p>
      </div>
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
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              Input Validation
            </code>
          </div>
        </div>
      </div>
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/state-a-component"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Managing State</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export const Solutions = () => {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="mb-2 font-medium">🎯 Solution Walkthrough</h3>
        <p className="text-muted-foreground">
          Learn how to build a form with live validation using controlled
          components and dynamic error messages. This involves:
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Use State for Form Values</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Set up <code>useState</code> hooks for form fields and their error
          messages. This ensures that every input field updates the UI in real
          time.
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Validate Input Dynamically</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use helper functions like <code>validateEmail</code> and{" "}
          <code>validatePassword</code> to check input values and update the
          corresponding error messages in state.
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">3️⃣ Display Errors Conditionally</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Render error messages only when they exist in the state, providing
          real-time feedback for invalid inputs.
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">🎨 Complete Solution</h4>
        <div className="ml-4">
          <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-lg border p-4">
            <code className="text-sm">{solutionCode}</code>
          </pre>
        </div>
      </div>
      <div>
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 list-disc text-muted-foreground">
          <li>• Forgetting to clear error messages for valid inputs.</li>
          <li>
            • Using inline validation logic instead of separate functions.
          </li>
          <li>• Not handling empty inputs properly.</li>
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
    "/live-validation-errors.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/live-validation-errors.js"],
    activeFile: "/live-validation-errors.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
