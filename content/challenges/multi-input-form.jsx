// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import MultiInputForm from './MultiInputForm';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-blue-200">
      <MultiInputForm />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import MultiInputForm from './MultiInputForm';

describe('MultiInputForm Component', () => {
  test('updates state correctly as users type into the form', () => {
    render(<MultiInputForm />);
    const nameInput = screen.getByPlaceholderText(/Name/);
    const emailInput = screen.getByPlaceholderText(/Email/);

    fireEvent.change(nameInput, { target: { value: 'Alex' } });
    expect(nameInput.value).toBe('Alex');

    fireEvent.change(emailInput, { target: { value: 'alex@example.com' } });
    expect(emailInput.value).toBe('alex@example.com');
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const MultiInputForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md">
      <div className="mb-4">
        <label htmlFor="name" className="block text-gray-700">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="email" className="block text-gray-700">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded"
        />
      </div>
      <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
        Submit
      </button>
    </form>
  );
};

export default MultiInputForm;
`;

const starterCode = `import React, { useState } from 'react';

// MultiInputForm Component
const MultiInputForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '' });

  const handleChange = (e) => {
    // TODO: Update the state with the input's name and value
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Log or process the form data on submit
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md">
      <div className="mb-4">
        <label htmlFor="name" className="block text-gray-700">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={() => {}}
          className="w-full px-3 py-2 border rounded"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="email" className="block text-gray-700">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={() => {}}
          className="w-full px-3 py-2 border rounded"
        />
      </div>
      <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
        Submit
      </button>
    </form>
  );
};

export default MultiInputForm;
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
          Build a form with multiple inputs, dynamically updating the state as
          the user types.
        </p>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• User registration forms.</li>
          <li>• Contact forms with multiple fields.</li>
          <li>• Search forms with advanced filters.</li>
        </ul>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>MultiInputForm</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>Capture user input dynamically for multiple fields.</li>
          <li>Update state immutably for each input change.</li>
          <li>Log the form data on submission.</li>
        </ul>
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
          Managing multiple inputs in a form is a common React pattern. Let’s
          break it down step by step.
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Using State for Form Data</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use a single state object to track the values of all inputs:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const [formData, setFormData] = useState({ name: '', email: '' });`}</code>
        </div>
        <h4 className="font-medium">2️⃣ Handling Input Changes</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Update state dynamically based on the input’s name and value:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData({ ...formData, [name]: value });
};`}</code>
        </div>
        <h4 className="font-medium">3️⃣ Form Submission</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Log or process the form data when the user submits:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const handleSubmit = (e) => {
  e.preventDefault();
  console.log('Form submitted:', formData);
};`}</code>
        </div>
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
    "/MultiInputForm.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/MultiInputForm.js"],
    activeFile: "/MultiInputForm.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
