// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import DisableSubmit from './disable-submit';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-blue-200">
      <DisableSubmit />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import DisableSubmit from './disable-submit';

describe('DisableSubmit Component', () => {
  test('submit button is disabled when fields are invalid', () => {
    render(<DisableSubmit />);
    const submitButton = screen.getByText('Submit');
    expect(submitButton).toBeDisabled();

    const nameInput = screen.getByPlaceholderText('Name');
    const emailInput = screen.getByPlaceholderText('Email');

    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    fireEvent.change(emailInput, { target: { value: 'johndoe@example.com' } });
    expect(submitButton).not.toBeDisabled();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const DisableSubmit = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isValid, setIsValid] = useState(false);

  const validateForm = () => {
    if (name.trim() !== '' && email.includes('@')) {
      setIsValid(true);
    } else {
      setIsValid(false);
    }
  };

  const handleNameChange = (e) => {
    setName(e.target.value);
    validateForm();
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    validateForm();
  };

  return (
    <div className="text-center bg-white p-8 rounded-lg shadow-md border border-gray-300">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Disable Submit</h1>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={handleNameChange}
          className="w-full p-2 border rounded-md"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={handleEmailChange}
          className="w-full p-2 border rounded-md"
        />
        <button
          type="submit"
          disabled={!isValid}
          className={'p-4 py-2 rounded-md transition ' + 
            (isValid
              ? 'bg-blue-500 text-white hover:bg-blue-600'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed')
          }
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default DisableSubmit;
`;

const starterCode = `import React, { useState } from 'react';

const DisableSubmit = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isValid, setIsValid] = useState(false);

  const validateForm = () => {
    // TODO: Add validation logic for name and email
  };

  const handleNameChange = (e) => {
    setName(e.target.value);
    validateForm();
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    validateForm();
  };

  return (
    <div className="text-center bg-white p-8 rounded-lg shadow-md border border-gray-300">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Disable Submit</h1>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={handleNameChange}
          className="w-full p-2 border rounded-md"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={handleEmailChange}
          className="w-full p-2 border rounded-md"
        />
        <button
          type="submit"
          disabled={!isValid}
          className={'px-4 py-2 rounded-md transition ' + 
            (isValid
              ? 'bg-blue-500 text-white hover:bg-blue-600'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed')
          }
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default DisableSubmit;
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
          Create a form with validation rules that disable the submit button
          until all fields are valid.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Enforcing form completion before submission.</li>
          <li>• Improving user experience by guiding valid input.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement the following:
        </p>
        <ul className="ml-6 list-disc space-y-2 text-sm">
          <li>
            Validate the &ldquo;Name&rdquo; field to ensure it is not empty.
          </li>
          <li>
            Validate the &ldquo;Email&rdquo; field to check for a valid email
            format.
          </li>
          <li>Enable the submit button only when both fields are valid.</li>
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
            <code className="px-1 py-0.5 text-sm">Validation</code>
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
            href="https://react.dev/learn/conditional-rendering"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Conditional Rendering</span>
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
          In this challenge, we’ll use state to track input values and validate
          them dynamically to enable or disable the submit button. Here’s how:
        </p>
      </div>

      {/* Key Steps */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ State Management</h4>
        <p className="text-muted-foreground">
          Use <code>useState</code> to store the values of the &quot;Name&quot;
          and &quot;Email&quot; fields, as well as a boolean to determine form
          validity.
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Validation</h4>
        <p className="text-muted-foreground">
          Implement a validation function to ensure that the name is not empty
          and the email contains a valid format.
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">3️⃣ Feedback</h4>
        <p className="text-muted-foreground">
          Use the validation results to dynamically enable or disable the submit
          button and provide visual feedback.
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
          <li>• Ensure consistent feedback for invalid inputs.</li>
          <li>• Provide real-time validation to improve UX.</li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Forgetting to reset the form after submission.</li>
          <li>• Overcomplicating the validation logic.</li>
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
    "/disable-submit.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/disable-submit.js"],
    activeFile: "/disable-submit.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
