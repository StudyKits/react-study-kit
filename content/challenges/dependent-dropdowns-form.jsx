// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import DependentDropdownsForm from './dependent-dropdowns-form';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-100 to-blue-200">
      <h1 className="text-2xl font-bold mb-4">Dependent Dropdowns Form</h1>
      <DependentDropdownsForm />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import DependentDropdownsForm from './dependent-dropdowns-form';

describe('DependentDropdownsForm Component', () => {
  test('updates second dropdown based on first dropdown selection', () => {
    render(<DependentDropdownsForm />);
    const categorySelect = screen.getByLabelText(/Select Category:/i);
    const subCategorySelect = screen.getByLabelText(/Select Subcategory:/i);

    fireEvent.change(categorySelect, { target: { value: 'Fruits' } });

    expect(subCategorySelect).toHaveTextContent(/Apple/);
    expect(subCategorySelect).toHaveTextContent(/Banana/);
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const DependentDropdownsForm = () => {
  const [formData, setFormData] = useState({
    category: '',
    subCategory: '',
  });

  const options = {
    Fruits: ['Apple', 'Banana', 'Cherry'],
    Vegetables: ['Carrot', 'Broccoli', 'Spinach'],
  };

  const handleCategoryChange = (e) => {
    setFormData({ category: e.target.value, subCategory: '' });
  };

  const handleSubCategoryChange = (e) => {
    setFormData((prev) => ({ ...prev, subCategory: e.target.value }));
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-sm">
      <label htmlFor="category" className="block mb-2 text-gray-700">
        Select Category:
      </label>
      <select
        id="category"
        value={formData.category}
        onChange={handleCategoryChange}
        className="w-full p-2 border rounded mb-4"
      >
        <option value="">Select...</option>
        {Object.keys(options).map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <label htmlFor="subCategory" className="block mb-2 text-gray-700">
        Select Subcategory:
      </label>
      <select
        id="subCategory"
        value={formData.subCategory}
        onChange={handleSubCategoryChange}
        disabled={!formData.category}
        className="w-full p-2 border rounded mb-4"
      >
        <option value="">Select...</option>
        {formData.category &&
          options[formData.category].map((subCategory) => (
            <option key={subCategory} value={subCategory}>
              {subCategory}
            </option>
          ))}
      </select>
    </div>
  );
};

export default DependentDropdownsForm;
`;

const starterCode = `import React, { useState } from 'react';

const DependentDropdownsForm = () => {
  const [formData, setFormData] = useState({
    category: '',
    subCategory: '',
  });

  const options = {
    Fruits: ['Apple', 'Banana', 'Cherry'],
    Vegetables: ['Carrot', 'Broccoli', 'Spinach'],
  };

  const handleCategoryChange = (e) => {
    // TODO: Update category in state and reset subCategory
  };

  const handleSubCategoryChange = (e) => {
    // TODO: Update subCategory in state
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-sm">
      <label htmlFor="category" className="block mb-2 text-gray-700">
        Select Category:
      </label>
      <select
        id="category"
        value={formData.category}
        onChange={handleCategoryChange}
        className="w-full p-2 border rounded mb-4"
      >
        <option value="">Select...</option>
        {Object.keys(options).map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <label htmlFor="subCategory" className="block mb-2 text-gray-700">
        Select Subcategory:
      </label>
      <select
        id="subCategory"
        value={formData.subCategory}
        onChange={handleSubCategoryChange}
        disabled={!formData.category}
        className="w-full p-2 border rounded mb-4"
      >
        <option value="">Select...</option>
        {formData.category &&
          options[formData.category].map((subCategory) => (
            <option key={subCategory} value={subCategory}>
              {subCategory}
            </option>
          ))}
      </select>
    </div>
  );
};

export default DependentDropdownsForm;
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
          Build a form with dependent dropdowns where the options of the second
          dropdown are based on the selection of the first dropdown.
        </p>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Creating category-based selectors in e-commerce.</li>
          <li>• Building complex forms with dynamic relationships.</li>
        </ul>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement dropdowns where the second dropdown updates dynamically
          based on the first dropdown&apos;s selection.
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
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              Controlled Components
            </code>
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
          Learn how to manage state for dependent dropdowns using React. The
          selected value in the first dropdown determines the options available
          in the second dropdown.
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ State Management</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use a state object to track the values of both dropdowns. Reset the
          second dropdown when the first dropdown changes.
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Dynamic Options</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Render the second dropdown&apos;s options dynamically based on the
          selected value of the first dropdown.
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">3️⃣ UI Interactions</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>disabled</code> for the second dropdown if no value is
          selected in the first dropdown. This improves user experience.
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">🎨 Complete Solution</h4>
        <div className="ml-4">
          <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-lg border p-4">
            <code className="text-sm">{solutionCode}</code>
          </pre>
        </div>
      </div>
      <div>
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 list-disc text-muted-foreground">
          <li>• Not resetting the second dropdown when the first changes.</li>
          <li>• Rendering dropdowns without proper state binding.</li>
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
    "/dependent-dropdowns-form.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/dependent-dropdowns-form.js"],
    activeFile: "/dependent-dropdowns-form.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
