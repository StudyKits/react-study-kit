// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import MultiFieldForm from './MultiFieldForm';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-green-300">
      <MultiFieldForm />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import MultiFieldForm from './MultiFieldForm';

describe('MultiFieldForm Component', () => {
  test('handles multiple fields with a single state object', () => {
    render(<MultiFieldForm />);
    const nameInput = screen.getByPlaceholderText('Enter your name');
    const emailInput = screen.getByPlaceholderText('Enter your email');
    const phoneInput = screen.getByPlaceholderText('Enter your phone');

    fireEvent.change(nameInput, { target: { value: 'Alex' } });
    expect(nameInput.value).toBe('Alex');

    fireEvent.change(emailInput, { target: { value: 'alex@example.com' } });
    expect(emailInput.value).toBe('alex@example.com');

    fireEvent.change(phoneInput, { target: { value: '1234567890' } });
    expect(phoneInput.value).toBe('1234567890');
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const MultiFieldForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  return (
    <div className="w-96 p-6 bg-white rounded-lg shadow-md">
      <form className="space-y-4">
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
          className="w-full p-2 border rounded"
        />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          className="w-full p-2 border rounded"
        />
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Enter your phone"
          className="w-full p-2 border rounded"
        />
        <div className="text-left space-y-2">
          <p><strong>Name:</strong> {formData.name}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Phone:</strong> {formData.phone}</p>
        </div>
      </form>
    </div>
  );
};

export default MultiFieldForm;
`;

const starterCode = `import React, { useState } from 'react';

const MultiFieldForm = () => {
  const [formData, setFormData] = useState({
    name: '', // TODO: Initialize name
    email: '', // TODO: Initialize email
    phone: '', // TODO: Initialize phone
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    // TODO: Update formData using name and value
  };

  return (
    <div className="w-96 p-6 bg-white rounded-lg shadow-md">
      <form className="space-y-4">
        <input
          type="text"
          name="name"
          value={formData.name} // TODO: Bind value to formData.name
          onChange={handleChange} // TODO: Handle input changes
          placeholder="Enter your name"
          className="w-full p-2 border rounded"
        />
        <input
          type="email"
          name="email"
          value={formData.email} // TODO: Bind value to formData.email
          onChange={handleChange} // TODO: Handle input changes
          placeholder="Enter your email"
          className="w-full p-2 border rounded"
        />
        <input
          type="tel"
          name="phone"
          value={formData.phone} // TODO: Bind value to formData.phone
          onChange={handleChange} // TODO: Handle input changes
          placeholder="Enter your phone"
          className="w-full p-2 border rounded"
        />
        <div className="text-left space-y-2">
          <p><strong>Name:</strong> {formData.name}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Phone:</strong> {formData.phone}</p>
        </div>
      </form>
    </div>
  );
};

export default MultiFieldForm;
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
          Manage multiple input fields (e.g., name, email, and phone) using a
          single state object.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Building multi-field forms efficiently.</li>
          <li>• Centralizing form data in state for easier management.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement the <strong>MultiFieldForm</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Use <code>useState</code> to store and update form data.
          </li>
          <li>
            Bind each input field to a corresponding property in the state
            object.
          </li>
          <li>
            Update state dynamically based on the <code>name</code> attribute of
            each input.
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
              Controlled Components
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              Dynamic State Updates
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
          Managing multiple fields with a single state object streamlines your
          code and makes it easier to maintain. Here’s how to implement it:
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
            • Use the <code>name</code> attribute to dynamically update state
            for each field.
          </li>
          <li>
            • Validate each field before submission to ensure data integrity.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Watch Out For</h4>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>• Forgetting to handle all fields when updating state.</li>
          <li>• Not sanitizing input data before using it.</li>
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
    "/MultiFieldForm.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/MultiFieldForm.js"],
    activeFile: "/MultiFieldForm.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
