// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import DynamicForm from './DynamicForm';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-100 to-purple-200">
      <DynamicForm />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import DynamicForm from './DynamicForm';

describe('DynamicForm Component', () => {
  test('allows users to add and remove input fields', () => {
    render(<DynamicForm />);

    const addButton = screen.getByText('Add Field');
    fireEvent.click(addButton);

    expect(screen.getAllByPlaceholderText('Enter value')).toHaveLength(2);

    const removeButton = screen.getAllByText('Remove')[0];
    fireEvent.click(removeButton);

    expect(screen.getAllByPlaceholderText('Enter value')).toHaveLength(1);
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const DynamicForm = () => {
  const [fields, setFields] = useState([{ id: Date.now(), value: '' }]);

  const addField = () => {
    setFields([...fields, { id: Date.now(), value: '' }]);
  };

  const removeField = (id) => {
    setFields(fields.filter((field) => field.id !== id));
  };

  const handleChange = (id, newValue) => {
    setFields(fields.map((field) =>
      field.id === id ? { ...field, value: newValue } : field
    ));
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-md space-y-4 w-96">
      {fields.map((field, index) => (
        <div key={field.id} className="flex items-center space-x-2">
          <input
            type="text"
            value={field.value}
            onChange={(e) => handleChange(field.id, e.target.value)}
            placeholder="Enter value"
            className="flex-1 p-2 border rounded"
          />
          <button
            onClick={() => removeField(field.id)}
            className="p-2 bg-red-500 text-white rounded"
          >
            Remove
          </button>
        </div>
      ))}
      <button
        onClick={addField}
        className="w-full p-2 bg-green-500 text-white rounded"
      >
        Add Field
      </button>
    </div>
  );
};

export default DynamicForm;
`;

const starterCode = `import React, { useState } from 'react';

const DynamicForm = () => {
  const [fields, setFields] = useState([{ id: Date.now(), value: '' }]);

  const addField = () => {
    // TODO: Add a new field with a unique ID
  };

  const removeField = (id) => {
    // TODO: Remove the field with the given ID
  };

  const handleChange = (id, newValue) => {
    // TODO: Update the value of the field with the given ID
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-md space-y-4 w-96">
      {fields.map((field, index) => (
        <div key={field.id} className="flex items-center space-x-2">
          <input
            type="text"
            value={field.value}
            onChange={(e) => handleChange(field.id, e.target.value)}
            placeholder="Enter value"
            className="flex-1 p-2 border rounded"
          />
          <button
            onClick={() => removeField(field.id)}
            className="p-2 bg-red-500 text-white rounded"
          >
            Remove
          </button>
        </div>
      ))}
      <button
        onClick={addField}
        className="w-full p-2 bg-green-500 text-white rounded"
      >
        Add Field
      </button>
    </div>
  );
};

export default DynamicForm;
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
          Build a form that allows users to dynamically add and remove input
          fields. This exercise teaches you how to manage arrays of state and
          create flexible, reusable UI components.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Creating forms for surveys or dynamic questionnaires.</li>
          <li>
            • Allowing users to add multiple email addresses or phone numbers.
          </li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement the following features:
        </p>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>1. Add new input fields dynamically.</li>
          <li>2. Remove specific input fields.</li>
          <li>3. Update the value of each input field.</li>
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
            <code className="px-1 py-0.5 text-sm">Array Manipulation</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Dynamic Rendering</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/managing-state"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• Managing State in React</span>
          </a>
          <a
            href="https://react.dev/learn/rendering-lists"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• Rendering Lists in React</span>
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
          Learn how to create a form that dynamically adds and removes input
          fields.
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
            • Use unique IDs for fields to avoid conflicts when updating or
            removing them.
          </li>
          <li>
            • Consider validation for each field, such as checking if fields are
            empty.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Watch Out For</h4>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>• Forgetting to update the array when fields are removed.</li>
          <li>
            • Using non-unique keys, which can cause unexpected rendering
            behavior.
          </li>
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
    "/App.js": { code: appCode, readOnly: true },
    "/App.test.js": { code: appTestCode, readOnly: true },
    "/DynamicForm.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/DynamicForm.js"],
    activeFile: "/DynamicForm.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
