// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import AdvancedForm from './AdvancedForm';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-yellow-100 to-orange-200">
      <AdvancedForm />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import AdvancedForm from './AdvancedForm';

describe('AdvancedForm Component', () => {
  test('validates and handles form inputs correctly', () => {
    render(<AdvancedForm />);
    const nameInput = screen.getByPlaceholderText(/Name/);
    const emailInput = screen.getByPlaceholderText(/Email/);
    const passwordInput = screen.getByPlaceholderText(/Password/);
    const submitButton = screen.getByText(/Submit/);

    // Test required field validation
    fireEvent.click(submitButton);
    expect(screen.getByText(/Name is required/)).toBeInTheDocument();

    // Test valid email
    fireEvent.change(emailInput, { target: { value: 'invalidEmail' } });
    fireEvent.click(submitButton);
    expect(screen.getByText(/Enter a valid email/)).toBeInTheDocument();

    // Test successful submission
    fireEvent.change(nameInput, { target: { value: 'Alex' } });
    fireEvent.change(emailInput, { target: { value: 'alex@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.click(submitButton);
    expect(screen.queryByText(/Enter a valid email/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Name is required/)).not.toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const AdvancedForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.includes('@')) newErrors.email = 'Enter a valid email';
    if (formData.password.length < 8)
      newErrors.password = 'Password must be at least 8 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log('Form submitted:', formData);
      setFormData({ name: '', email: '', password: '' });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-white rounded shadow-md w-96">
      <h1 className="text-2xl font-bold mb-4">Advanced Form Validation</h1>
      <div className="mb-4">
        <label className="block text-gray-700">Name</label>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded"
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
      </div>
      <div className="mb-4">
        <label className="block text-gray-700">Email</label>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded"
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
      </div>
      <div className="mb-4">
        <label className="block text-gray-700">Password</label>
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded"
        />
        {errors.password && (
          <p className="text-red-500 text-sm">{errors.password}</p>
        )}
      </div>
      <button
        type="submit"
        className="w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Submit
      </button>
    </form>
  );
};

export default AdvancedForm;
`;

const starterCode = `import React, { useState } from 'react';

// AdvancedForm Component
const AdvancedForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    // TODO: Implement validation logic for name, email, and password
    return true; // Replace with validation result
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Call validate() and handle successful submission
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    // TODO: Update formData state dynamically
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-white rounded shadow-md w-96">
      <h1 className="text-2xl font-bold mb-4">Advanced Form Validation</h1>
      <div className="mb-4">
        <label className="block text-gray-700">Name</label>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded"
        />
        {/* TODO: Display error for name */}
      </div>
      <div className="mb-4">
        <label className="block text-gray-700">Email</label>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded"
        />
        {/* TODO: Display error for email */}
      </div>
      <div className="mb-4">
        <label className="block text-gray-700">Password</label>
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded"
        />
        {/* TODO: Display error for password */}
      </div>
      <button
        type="submit"
        className="w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Submit
      </button>
    </form>
  );
};

export default AdvancedForm;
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
          Build a form with multiple fields and advanced validation rules to
          ensure user input integrity.
        </p>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• User registration or login forms.</li>
          <li>
            • Forms with complex validation rules (e.g., signup, checkout).
          </li>
        </ul>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>AdvancedForm</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>Validate user inputs (name, email, and password).</li>
          <li>Display error messages for invalid inputs.</li>
          <li>Clear errors and reset the form on successful submission.</li>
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
          Advanced form validation ensures user input integrity and improves the
          user experience. Here’s how to approach it:
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Validating Inputs</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Implement validation logic to check required fields, valid email
          format, and password length:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`if (!formData.name.trim()) newErrors.name = 'Name is required';
if (!formData.email.includes('@')) newErrors.email = 'Enter a valid email';
if (formData.password.length < 8)
  newErrors.password = 'Password must be at least 8 characters';`}</code>
        </div>
        <h4 className="font-medium">2️⃣ Handling State Updates</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>setFormData</code> to dynamically update input values:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData({ ...formData, [name]: value });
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
    "/AdvancedForm.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/AdvancedForm.js", "/App.js"],
    activeFile: "/AdvancedForm.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
