// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import FormWithProgressBar from './form-with-progress-bar';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-blue-200">
      <h1 className="text-2xl font-bold mb-4">Form with Progress Bar</h1>
      <FormWithProgressBar />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import FormWithProgressBar from './form-with-progress-bar';

describe('FormWithProgressBar Component', () => {
  test('updates progress bar as fields are completed', () => {
    render(<FormWithProgressBar />);
    const nameInput = screen.getByLabelText(/Name:/i);
    const emailInput = screen.getByLabelText(/Email:/i);

    fireEvent.change(nameInput, { target: { value: 'Alex' } });
    fireEvent.change(emailInput, { target: { value: 'alex@example.com' } });

    expect(screen.getByText(/Progress: 100%/)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const FormWithProgressBar = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  const calculateProgress = () => {
    const filledFields = Object.values(formData).filter((value) => value).length;
    return (filledFields / Object.keys(formData).length) * 100;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-sm">
      <div className="mb-4">
        <div className="h-2 bg-gray-300 rounded">
          <div
            className="h-2 bg-blue-500 rounded"
            style={{ width: \`\${calculateProgress()}%\` }}
          />
        </div>
        <p className="text-gray-600 mt-2">Progress: {calculateProgress()}%</p>
      </div>
      <form>
        <label htmlFor="name" className="block mb-2 text-gray-700">Name:</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-4"
        />
        <label htmlFor="email" className="block mb-2 text-gray-700">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-4"
        />
      </form>
    </div>
  );
};

export default FormWithProgressBar;
`;

const starterCode = `import React, { useState } from 'react';

const FormWithProgressBar = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  const calculateProgress = () => {
    // TODO: Calculate the progress percentage based on filled fields
    return 0;
  };

  const handleChange = (e) => {
    // TODO: Update the form data state dynamically
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-sm">
      <div className="mb-4">
        <div className="h-2 bg-gray-300 rounded">
          <div
            className="h-2 bg-blue-500 rounded"
            style={{ width: \`\${calculateProgress()}%\` }}
          />
        </div>
        <p className="text-gray-600 mt-2">Progress: {calculateProgress()}%</p>
      </div>
      <form>
        <label htmlFor="name" className="block mb-2 text-gray-700">Name:</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-4"
        />
        <label htmlFor="email" className="block mb-2 text-gray-700">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-4"
        />
      </form>
    </div>
  );
};

export default FormWithProgressBar;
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
          Build a form with a progress bar that updates dynamically based on the
          completion of fields.
        </p>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Step-by-step forms with progress feedback.</li>
          <li>• Enhancing form UX with visual indicators.</li>
        </ul>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Create a progress bar that updates based on the number of completed
          fields.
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
            <code className="rounded bg-muted px-1 py-0.5 text-sm">Forms</code>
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
          This solution dynamically calculates progress by tracking the number
          of filled fields in the form state.
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ State Management</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Define a state object for form fields. Use keys for each input field,
          and their values to track user input.
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Progress Calculation</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Calculate progress as a percentage: the ratio of filled fields to the
          total fields multiplied by 100.
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">3️⃣ UI Updates</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Bind the progress calculation to the style of the progress bar, and
          display the percentage to the user.
        </p>
      </div>
      <div>
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 list-disc text-muted-foreground">
          <li>• Forgetting to initialize state for all fields.</li>
          <li>• Not handling edge cases like empty input.</li>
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
    "/form-with-progress-bar.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/form-with-progress-bar.js"],
    activeFile: "/form-with-progress-bar.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
