// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import ValidationFeedback from './validation-feedback';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-green-200">
      <h1 className="text-2xl font-bold mb-4">Validation Feedback</h1>
      <ValidationFeedback />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ValidationFeedback from './validation-feedback';

describe('Validation Feedback', () => {
  test('displays a validation message for an empty input', () => {
    render(<ValidationFeedback />);
    const submitButton = screen.getByText('Submit');
    fireEvent.click(submitButton);
    expect(screen.getByText(/please fill out this field/i)).toBeInTheDocument();
  });

  test('displays a success message for valid input', () => {
    render(<ValidationFeedback />);
    const input = screen.getByPlaceholderText('Enter your name');
    const submitButton = screen.getByText('Submit');
    fireEvent.change(input, { target: { value: 'John' } });
    fireEvent.click(submitButton);
    expect(screen.getByText(/form submitted successfully!/i)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const ValidationFeedback = () => {
  const [inputValue, setInputValue] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) {
      setMessage('Please fill out this field.');
    } else {
      setMessage('Form submitted successfully!');
    }
  };

  return (
    <div className="p-4 bg-white rounded shadow-md">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="block w-full p-2 mb-2 border border-gray-300 rounded"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Submit
        </button>
      </form>
      {message && <p className="mt-2 text-sm text-red-500">{message}</p>}
    </div>
  );
};

export default ValidationFeedback;
`;

const starterCode = `import React, { useState } from 'react';

const ValidationFeedback = () => {
  const [inputValue, setInputValue] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Add validation logic for input field
  };

  return (
    <div className="p-4 bg-white rounded shadow-md">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="block w-full p-2 mb-2 border border-gray-300 rounded"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Submit
        </button>
      </form>
      {/* TODO: Display validation message here */}
    </div>
  );
};

export default ValidationFeedback;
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
          Add basic validation to a form. Display an error message if the input
          is empty or a success message upon valid submission.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Validating user input for forms and applications.</li>
          <li>• Providing instant feedback for better user experience.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a validation system that checks for an empty input field.
          Display a red error message when the field is empty and a success
          message when a valid input is submitted.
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
              Form Validation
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
          Learn how to implement basic form validation using state management in
          React. Follow these steps to understand the solution:
        </p>
      </div>

      {/* Detailed Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Managing State</h4>
        <p className="text-muted-foreground">
          Use the <code>useState</code> hook to manage the input value and the
          validation message. The <code>inputValue</code> state tracks the input
          field, while <code>message</code> state displays feedback.
        </p>

        <h4 className="font-medium">2️⃣ Handling Submit</h4>
        <p className="text-muted-foreground">
          On form submission, check if the input is empty. If it is, update the
          message state to show an error message. Otherwise, display a success
          message.
        </p>

        <h4 className="font-medium">3️⃣ Real-Time Feedback</h4>
        <p className="text-muted-foreground">
          Use <code>onChange</code> to update the input value dynamically as the
          user types.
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
          <li>
            • Use <code>trim()</code> to remove extra spaces from user input.
          </li>
          <li>• Customize validation rules for specific requirements.</li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Not preventing the default form submission behavior.</li>
          <li>• Forgetting to update the message state dynamically.</li>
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
    "/validation-feedback.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/validation-feedback.js"],
    activeFile: "/validation-feedback.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
