// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import EmailValidationInput from './EmailValidationInput';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-pink-100 to-red-200">
      <EmailValidationInput />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import EmailValidationInput from './EmailValidationInput';

describe('EmailValidationInput Component', () => {
  test('validates email input in real-time', () => {
    render(<EmailValidationInput />);
    const input = screen.getByPlaceholderText(/enter your email/i);
    const validationMessage = screen.getByText(/invalid email address/i);

    // Initial state
    expect(validationMessage).toBeInTheDocument();

    // Type a valid email
    fireEvent.change(input, { target: { value: 'test@example.com' } });
    expect(screen.getByText(/valid email address/i)).toBeInTheDocument();

    // Type an invalid email
    fireEvent.change(input, { target: { value: 'invalid-email' } });
    expect(screen.getByText(/invalid email address/i)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const EmailValidationInput = () => {
  const [email, setEmail] = useState('');
  const [isValid, setIsValid] = useState(false);

  const validateEmail = (value) => {
    // Simple email validation regex
    const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    return emailRegex.test(value);
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    setIsValid(validateEmail(value));
  };

  return (
    <div className="w-80 space-y-3 text-center">
      <input
        type="email"
        value={email}
        onChange={handleChange}
        placeholder="Enter your email"
        className="w-full p-2 border rounded"
      />
      <p
        className={
          isValid ? 'text-green-600' : 'text-red-600'
        }
      >
        {isValid ? 'Valid email address' : 'Invalid email address'}
      </p>
    </div>
  );
};

export default EmailValidationInput;
`;

const starterCode = `import React, { useState } from 'react';

const EmailValidationInput = () => {
  const [email, setEmail] = useState(''); // State to track input value
  const [isValid, setIsValid] = useState(false); // State to track validity

  const validateEmail = (value) => {
    // TODO: Add regex to validate email
    return true;
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setEmail(value); // Update email state
    setIsValid(validateEmail(value)); // Validate email and update validity state
  };

  return (
    <div className="w-80 space-y-3 text-center">
      <input
        type="email"
        value={email} // Bind input value to state
        onChange={handleChange} // Handle changes to validate email
        placeholder="Enter your email"
        className="w-full p-2 border rounded"
      />
      <p
        className={
          isValid ? 'text-green-600' : 'text-red-600'
        }
      >
        {/* TODO: Show validation message dynamically */}
      </p>
    </div>
  );
};

export default EmailValidationInput;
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
          Validate an email input field in real time as the user types.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Validating email addresses during user sign-up or login.</li>
          <li>
            • Real-time feedback for form inputs to improve user experience.
          </li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement the <strong>EmailValidationInput</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Use <code>useState</code> to manage the input value.
          </li>
          <li>Validate the input using a regex pattern for email addresses.</li>
          <li>
            Display dynamic feedback for valid and invalid email addresses.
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
              Regex Validation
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
          <a
            href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• MDN: Regular Expressions</span>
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
          Real-time email validation improves user experience by providing
          immediate feedback. Here’s how you can implement it:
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
            • Use a debounce function for performance when validating complex
            inputs.
          </li>
          <li>• Provide clear error messages to guide users.</li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Watch Out For</h4>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>• Overly complex validation logic that impacts performance.</li>
          <li>• Forgetting to trim whitespace in the input value.</li>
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
    "/EmailValidationInput.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/EmailValidationInput.js"],
    activeFile: "/EmailValidationInput.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
