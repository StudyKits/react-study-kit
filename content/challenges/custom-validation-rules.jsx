// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import CustomValidationForm from './CustomValidationForm';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-red-100 to-yellow-200">
      <CustomValidationForm />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import CustomValidationForm from './CustomValidationForm';

describe('CustomValidationForm Component', () => {
  test('validates form inputs and shows error messages', () => {
    render(<CustomValidationForm />);

    const submitButton = screen.getByText('Submit');
    fireEvent.click(submitButton);

    expect(screen.getByText(/Name is required/)).toBeInTheDocument();
    expect(screen.getByText(/Email is not valid/)).toBeInTheDocument();

    const nameInput = screen.getByLabelText(/Name/i);
    const emailInput = screen.getByLabelText(/Email/i);

    fireEvent.change(nameInput, { target: { value: 'Alex' } });
    fireEvent.change(emailInput, { target: { value: 'alex@example.com' } });
    fireEvent.click(submitButton);

    expect(screen.queryByText(/Name is required/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Email is not valid/)).not.toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const CustomValidationForm = () => {
  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    age: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formValues.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formValues.email.includes('@')) {
      newErrors.email = 'Email is not valid';
    }

    if (!formValues.age || isNaN(formValues.age) || formValues.age < 18) {
      newErrors.age = 'Age must be a number and at least 18';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      alert('Form submitted successfully!');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow-md w-80"
    >
      <div className="mb-4">
        <label className="block mb-2 font-medium text-gray-800" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          name="name"
          value={formValues.name}
          onChange={handleChange}
          className="w-full p-2 border rounded-lg"
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
      </div>

      <div className="mb-4">
        <label className="block mb-2 font-medium text-gray-800" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          value={formValues.email}
          onChange={handleChange}
          className="w-full p-2 border rounded-lg"
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email}</p>
        )}
      </div>

      <div className="mb-4">
        <label className="block mb-2 font-medium text-gray-800" htmlFor="age">
          Age
        </label>
        <input
          id="age"
          name="age"
          value={formValues.age}
          onChange={handleChange}
          className="w-full p-2 border rounded-lg"
        />
        {errors.age && <p className="text-red-500 text-sm">{errors.age}</p>}
      </div>

      <button
        type="submit"
        className="w-full bg-blue-500 text-white p-2 rounded-lg"
      >
        Submit
      </button>
    </form>
  );
};

export default CustomValidationForm;
`;

const starterCode = `import React, { useState } from 'react';

const CustomValidationForm = () => {
  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    age: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    // TODO: Add validation logic for name, email, and age
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    // TODO: Update the form values state
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Validate the form and set errors if any
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow-md w-80"
    >
      <div className="mb-4">
        <label className="block mb-2 font-medium text-gray-800" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          name="name"
          value={formValues.name}
          onChange={handleChange}
          className="w-full p-2 border rounded-lg"
        />
        {/* TODO: Display error for name */}
      </div>

      <div className="mb-4">
        <label className="block mb-2 font-medium text-gray-800" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          value={formValues.email}
          onChange={handleChange}
          className="w-full p-2 border rounded-lg"
        />
        {/* TODO: Display error for email */}
      </div>

      <div className="mb-4">
        <label className="block mb-2 font-medium text-gray-800" htmlFor="age">
          Age
        </label>
        <input
          id="age"
          name="age"
          value={formValues.age}
          onChange={handleChange}
          className="w-full p-2 border rounded-lg"
        />
        {/* TODO: Display error for age */}
      </div>

      <button
        type="submit"
        className="w-full bg-blue-500 text-white p-2 rounded-lg"
      >
        Submit
      </button>
    </form>
  );
};

export default CustomValidationForm;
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
      <h3 className="mb-2 font-medium">📝 Description</h3>
      <p className="text-muted-foreground">
        Build a form with custom validation rules for each input field, such as
        ensuring valid email format and age restrictions. Show error messages
        for invalid entries.
      </p>
      <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
      <ul className="ml-6 space-y-2 text-muted-foreground">
        <li>• Validating user input in registration forms.</li>
        <li>• Creating interactive and user-friendly forms.</li>
      </ul>
      <h3 className="mb-2 font-medium">🎯 Your Task</h3>
      <p className="ml-6 text-muted-foreground">
        Validate a form with custom rules for name, email, and age inputs.
      </p>
    </div>
  );
};

export const Solutions = () => {
  return (
    <div className="space-y-8">
      <h3 className="mb-2 font-medium">🎯 Solution Walkthrough</h3>
      <p className="text-muted-foreground">
        Validate each input by setting rules for valid data and updating errors
        dynamically based on the state.
      </p>
      <h4 className="font-medium">🎨 Complete Solution</h4>
      <pre className="overflow-x-auto whitespace-pre-wrap">
        <code>{solutionCode}</code>
      </pre>
      <h4 className="font-medium">💡 Pro Tips</h4>
      <ul className="ml-6 space-y-2">
        <li>• Validate inputs on blur for better performance.</li>
        <li>• Use regex for email validation.</li>
      </ul>
      <h4 className="font-medium">⚠️ Common Mistakes</h4>
      <ul className="ml-6 space-y-2">
        <li>• Missing required fields during validation.</li>
        <li>• Forgetting to clear errors on successful input.</li>
      </ul>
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
    "/CustomValidationForm.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/CustomValidationForm.js"],
    activeFile: "/CustomValidationForm.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
