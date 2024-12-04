// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import PasswordConfirmation from './password-confirmation';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-100 to-pink-200">
      <PasswordConfirmation />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import PasswordConfirmation from './password-confirmation';

describe('PasswordConfirmation Component', () => {
  test('displays error when passwords do not match', () => {
    render(<PasswordConfirmation />);
    const passwordInput = screen.getByPlaceholderText('Enter password');
    const confirmPasswordInput = screen.getByPlaceholderText('Confirm password');
    const submitButton = screen.getByText('Submit');

    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.change(confirmPasswordInput, { target: { value: 'password321' } });
    fireEvent.click(submitButton);

    expect(screen.getByText('Passwords do not match')).toBeInTheDocument();
  });

  test('displays success message when passwords match', () => {
    render(<PasswordConfirmation />);
    const passwordInput = screen.getByPlaceholderText('Enter password');
    const confirmPasswordInput = screen.getByPlaceholderText('Confirm password');
    const submitButton = screen.getByText('Submit');

    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.change(confirmPasswordInput, { target: { value: 'password123' } });
    fireEvent.click(submitButton);

    expect(screen.getByText('Password confirmed')).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const PasswordConfirmation = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === confirmPassword) {
      setMessage('Password confirmed');
    } else {
      setMessage('Passwords do not match');
    }
  };

  return (
    <div className="text-center bg-white p-8 rounded-lg shadow-md border border-gray-300">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Password Confirmation</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 border rounded-md"
        />
        <input
          type="password"
          placeholder="Confirm password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full p-2 border rounded-md"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
        >
          Submit
        </button>
      </form>
      {message && (
        <p
          className={'mt-4 font-semibold ' + 
            (message === 'Password confirmed' ? 'text-green-600' : 'text-red-600')
          }
        >
          {message}
        </p>
      )}
    </div>
  );
};

export default PasswordConfirmation;
`;

const starterCode = `import React, { useState } from 'react';

const PasswordConfirmation = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Check if passwords match and set appropriate message
  };

  return (
    <div className="text-center bg-white p-8 rounded-lg shadow-md border border-gray-300">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Password Confirmation</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 border rounded-md"
        />
        <input
          type="password"
          placeholder="Confirm password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full p-2 border rounded-md"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
        >
          Submit
        </button>
      </form>
      {message && (
        <p
          className={'mt-4 font-semibold ' + 
            (message === 'Password confirmed' ? 'text-green-600' : 'text-red-600')
          }
        >
          {message}
        </p>
      )}
    </div>
  );
};

export default PasswordConfirmation;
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
          Build a form with two password fields to validate user input. Display
          a success message if the passwords match and an error message
          otherwise.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Account registration and password reset forms.</li>
          <li>• Enhancing user input validation in secure fields.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement the following features:
        </p>
        <ul className="ml-6 list-disc space-y-2 text-sm">
          <li>Validate that the two passwords match upon form submission.</li>
          <li>Display a success or error message based on the input.</li>
          <li>Ensure the fields update state dynamically as the user types.</li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">useState</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Form Validation</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Conditional Rendering</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/thinking-in-react#step-5-add-inverse-data-flow"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Handling Events</span>
          </a>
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
          This challenge demonstrates how to validate user input in a React
          form. We&apos;ll break it down into manageable steps:
        </p>
      </div>

      {/* Key Steps */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ State Management</h4>
        <p className="text-muted-foreground">
          Use <code>useState</code> to manage the password and confirmation
          inputs. This ensures real-time updates as the user types.
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Validation</h4>
        <p className="text-muted-foreground">
          Compare the two state values upon form submission. Use a simple
          equality check to verify if the passwords match.
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">3️⃣ Feedback</h4>
        <p className="text-muted-foreground">
          Conditionally render feedback messages to inform the user if the input
          is valid or not.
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
          <li>• Keep feedback concise and clear for better UX.</li>
          <li>
            • Use semantic HTML like <code>form</code> for forms.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Forgetting to prevent the default form submission.</li>
          <li>• Not resetting the fields after validation.</li>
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
    "/password-confirmation.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/password-confirmation.js"],
    activeFile: "/password-confirmation.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
