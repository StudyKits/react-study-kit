// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import BasicRegistrationForm from './basic-registration-form';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-green-200">
      <BasicRegistrationForm />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import BasicRegistrationForm from './basic-registration-form';

describe('BasicRegistrationForm Component', () => {
  test('renders the form and handles submission', () => {
    render(<BasicRegistrationForm />);
    const input = screen.getByPlaceholderText('Enter your name');
    const button = screen.getByText('Submit');

    fireEvent.change(input, { target: { value: 'John Doe' } });
    fireEvent.click(button);

    expect(screen.getByText('Thank you, John Doe!')).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const BasicRegistrationForm = () => {
  const [name, setName] = useState('');
  const [submittedName, setSubmittedName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedName(name);
    setName(''); // Clear the input field
  };

  return (
    <div className="text-center bg-white p-8 rounded-lg shadow-md border border-gray-200">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Register</h1>
      {submittedName ? (
        <p className="text-green-600 font-semibold">
          Thank you, {submittedName}!
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-2 border rounded-md"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
          >
            Submit
          </button>
        </form>
      )}
    </div>
  );
};

export default BasicRegistrationForm;
`;

const starterCode = `import React, { useState } from 'react';

const BasicRegistrationForm = () => {
  const [name, setName] = useState('');
  const [submittedName, setSubmittedName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Update the submittedName state with the entered name
  };

  return (
    <div className="text-center bg-white p-8 rounded-lg shadow-md border border-gray-200">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Register</h1>
      {submittedName ? (
        <p className="text-green-600 font-semibold">
          Thank you, {submittedName}!
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-2 border rounded-md"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
          >
            Submit
          </button>
        </form>
      )}
    </div>
  );
};

export default BasicRegistrationForm;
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
          Build a simple registration form with a single input and a submit
          button. The input field should update the state as the user types, and
          upon submission, display a thank-you message with the entered name.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• User registration forms.</li>
          <li>• Simple input handling and validation tasks.</li>
          <li>• Forms in onboarding or survey flows.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement the form logic so that it:
        </p>
        <ul className="ml-6 list-disc space-y-2 text-sm">
          <li>Updates state with the entered name.</li>
          <li>Displays a thank-you message with the submitted name.</li>
          <li>Clears the input field after submission.</li>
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
            <code className="px-1 py-0.5 text-sm">Event Handling</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Form Submission</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/responding-to-events#adding-event-handlers"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Handling Events</span>
          </a>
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
          The Basic Registration Form demonstrates how to use React state to
          handle input fields and submit forms. Below is a detailed breakdown of
          the solution:
        </p>
      </div>

      {/* Key Steps */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Managing Input State</h4>
        <p className="text-muted-foreground">
          The <code>useState</code> hook is used to track the input field&apos;s
          value. As the user types, the <code>onChange</code> handler updates
          the state with the input&apos;s current value.
        </p>
        <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-lg border p-4">
          <code>{`const [name, setName] = useState('');`}</code>
        </pre>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Handling Form Submission</h4>
        <p className="text-muted-foreground">
          When the form is submitted, the <code>handleSubmit</code> function
          prevents the default browser behavior, updates the submitted state,
          and clears the input field.
        </p>
        <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-lg border p-4">
          <code>{`const handleSubmit = (e) => {
  e.preventDefault();
  setSubmittedName(name);
  setName('');
};`}</code>
        </pre>
      </div>

      {/* Pro Tips */}
      <div>
        <h4 className="font-medium">💡 Pro Tips</h4>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>
            • Always prevent the default form submission behavior in React.
          </li>
          <li>
            • Clear the input field after submission for a better user
            experience.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>
            • Forgetting to bind the input field&apos;s value to the state.
          </li>
          <li>• Not resetting the input field after submission.</li>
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
    "/basic-registration-form.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/basic-registration-form.js", "/App.js"],
    activeFile: "/basic-registration-form.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
