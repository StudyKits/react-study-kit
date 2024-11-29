// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import NestedFieldsForm from './nested-fields-form';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-teal-200">
      <h1 className="text-2xl font-bold mb-4">Form with Nested Fields</h1>
      <NestedFieldsForm />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import NestedFieldsForm from './nested-fields-form';

describe('NestedFieldsForm Component', () => {
  test('updates address fields dynamically', () => {
    render(<NestedFieldsForm />);
    const streetInput = screen.getByLabelText(/Street:/i);
    const cityInput = screen.getByLabelText(/City:/i);

    fireEvent.change(streetInput, { target: { value: '123 Main St' } });
    fireEvent.change(cityInput, { target: { value: 'Springfield' } });

    expect(screen.getByText(/123 Main St, Springfield/)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const NestedFieldsForm = () => {
  const [formData, setFormData] = useState({
    address: {
      street: '',
      city: '',
      state: '',
    },
  });

  const handleInputChange = (e, field) => {
    setFormData((prev) => ({
      address: {
        ...prev.address,
        [field]: e.target.value,
      },
    }));
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-md">
      <h2 className="text-lg font-bold mb-4">Enter Your Address</h2>
      <div className="mb-4">
        <label htmlFor="street" className="block text-gray-700">
          Street:
        </label>
        <input
          type="text"
          id="street"
          value={formData.address.street}
          onChange={(e) => handleInputChange(e, 'street')}
          className="w-full p-2 border rounded"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="city" className="block text-gray-700">
          City:
        </label>
        <input
          type="text"
          id="city"
          value={formData.address.city}
          onChange={(e) => handleInputChange(e, 'city')}
          className="w-full p-2 border rounded"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="state" className="block text-gray-700">
          State:
        </label>
        <input
          type="text"
          id="state"
          value={formData.address.state}
          onChange={(e) => handleInputChange(e, 'state')}
          className="w-full p-2 border rounded"
        />
      </div>
      <p className="text-gray-700">
        Address: {formData.address.street}, {formData.address.city},{" "}
        {formData.address.state}
      </p>
    </div>
  );
};

export default NestedFieldsForm;
`;

const starterCode = `import React, { useState } from 'react';

const NestedFieldsForm = () => {
  const [formData, setFormData] = useState({
    address: {
      street: '',
      city: '',
      state: '',
    },
  });

  const handleInputChange = (e, field) => {
    // TODO: Update the specific field in the address object in state
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-md">
      <h2 className="text-lg font-bold mb-4">Enter Your Address</h2>
      <div className="mb-4">
        <label htmlFor="street" className="block text-gray-700">
          Street:
        </label>
        <input
          type="text"
          id="street"
          value={formData.address.street}
          onChange={(e) => handleInputChange(e, 'street')}
          className="w-full p-2 border rounded"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="city" className="block text-gray-700">
          City:
        </label>
        <input
          type="text"
          id="city"
          value={formData.address.city}
          onChange={(e) => handleInputChange(e, 'city')}
          className="w-full p-2 border rounded"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="state" className="block text-gray-700">
          State:
        </label>
        <input
          type="text"
          id="state"
          value={formData.address.state}
          onChange={(e) => handleInputChange(e, 'state')}
          className="w-full p-2 border rounded"
        />
      </div>
      {/* TODO: Display the full address dynamically */}
    </div>
  );
};

export default NestedFieldsForm;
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
          Create a form with nested fields, such as an address form with
          subfields like street, city, and state.
        </p>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Address forms in e-commerce checkout pages.</li>
          <li>• Complex data entry forms with hierarchical data.</li>
        </ul>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a form with nested fields, allowing the user to input and
          dynamically update their address information.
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
          Learn how to manage nested fields in a form by using a structured
          state object and dynamically updating subfields based on user input.
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Use a Nested State Object</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Create a state object with nested fields, such as an address object
          containing street, city, and state. Initialize it with empty strings.
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Handle Nested Updates</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use a single handler function to update specific fields in the nested
          object. Use the <code>spread operator</code> to ensure other fields
          remain unchanged.
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">3️⃣ Display Nested Data</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Render the nested data dynamically to provide real-time feedback to
          the user.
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
          <li>• Forgetting to spread the previous state in nested updates.</li>
          <li>• Not initializing the nested fields properly in state.</li>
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
    "/nested-fields-form.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/nested-fields-form.js"],
    activeFile: "/nested-fields-form.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
