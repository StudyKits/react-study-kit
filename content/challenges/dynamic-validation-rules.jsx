// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import DynamicValidationRules from './dynamic-validation-rules';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200">
      <h1 className="text-2xl font-bold mb-4">Dynamic Validation Rules</h1>
      <DynamicValidationRules />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import DynamicValidationRules from './dynamic-validation-rules';

describe('DynamicValidationRules Component', () => {
  test('validates based on dynamic rules', () => {
    render(<DynamicValidationRules />);
    const input = screen.getByLabelText(/Enter your input:/i);
    const feedback = screen.getByTestId('feedback');

    fireEvent.change(input, { target: { value: 'short' } });
    expect(feedback).toHaveTextContent(/Input must be at least 8 characters long/i);

    fireEvent.change(input, { target: { value: 'longenough' } });
    expect(feedback).toHaveTextContent(/Input is valid/i);
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const DynamicValidationRules = () => {
  const [inputValue, setInputValue] = useState('');
  const [validationMessage, setValidationMessage] = useState('');

  const validateInput = (value) => {
    if (value.length < 8) {
      return 'Input must be at least 8 characters long.';
    }
    if (!/[A-Z]/.test(value)) {
      return 'Input must include at least one uppercase letter.';
    }
    if (!/\d/.test(value)) {
      return 'Input must include at least one number.';
    }
    return 'Input is valid!';
  };

  const handleChange = (e) => {
    const { value } = e.target;
    setInputValue(value);
    setValidationMessage(validateInput(value));
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-sm">
      <label htmlFor="input" className="block mb-2 text-gray-700">
        Enter your input:
      </label>
      <input
        type="text"
        id="input"
        value={inputValue}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-4"
      />
      <div data-testid="feedback" className="text-sm text-gray-600">
        {validationMessage}
      </div>
    </div>
  );
};

export default DynamicValidationRules;
`;

const starterCode = `import React, { useState } from 'react';

const DynamicValidationRules = () => {
  const [inputValue, setInputValue] = useState('');
  const [validationMessage, setValidationMessage] = useState('');

  const validateInput = (value) => {
    // TODO: Add dynamic validation rules here
    return 'Validation feedback goes here';
  };

  const handleChange = (e) => {
    const { value } = e.target;
    setInputValue(value);
    setValidationMessage(validateInput(value));
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-sm">
      <label htmlFor="input" className="block mb-2 text-gray-700">
        Enter your input:
      </label>
      <input
        type="text"
        id="input"
        value={inputValue}
        onChange={handleChange}
        className="w-full p-2 border rounded mb-4"
      />
      <div data-testid="feedback" className="text-sm text-gray-600">
        {validationMessage}
      </div>
    </div>
  );
};

export default DynamicValidationRules;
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
          Create a controlled input field that applies dynamic validation rules
          based on user input. Display appropriate feedback messages for invalid
          inputs.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Dynamic validation in registration forms.</li>
          <li>• Custom input validation for secure fields.</li>
          <li>• Real-time feedback for user inputs.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement the validation logic in the <code>validateInput</code>{" "}
          function to dynamically check:
        </p>
        <ul className="ml-6 space-y-2">
          <li>• Minimum length (e.g., 8 characters).</li>
          <li>• Presence of an uppercase letter.</li>
          <li>• Presence of a number.</li>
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
              Validation Rules
            </code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/managing-state"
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
      {/* Introduction */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Solution Walkthrough</h3>
        <p className="text-muted-foreground">
          This solution demonstrates how to validate user inputs dynamically
          with feedback. We use <code>useState</code> to track the input value
          and validation message, applying different rules based on the content.
        </p>
      </div>

      {/* Step Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Track Input State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useState</code> to store the input value and validation
          feedback. Update the state as the user types.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Implement Validation Rules</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Define rules in the <code>validateInput</code> function, such as
          minimum length, uppercase letters, and numbers. Return a validation
          message based on the input.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">3️⃣ Real-Time Feedback</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Display validation feedback dynamically as the user types. Use the
          <code>validationMessage</code> state to update the message in real
          time.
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
        <ul className="ml-4 space-y-2 text-muted-foreground">
          <li>• Forgetting to update feedback messages in real time.</li>
          <li>
            • Applying validation rules incorrectly (e.g., missing regex for
            uppercase or numbers).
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
    "/dynamic-validation-rules.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/dynamic-validation-rules.js"],
    activeFile: "/dynamic-validation-rules.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
