// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import FormWithLocalStorage from './form-local-storage';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-teal-200">
      <h1 className="text-2xl font-bold mb-4">Form with Local Storage</h1>
      <FormWithLocalStorage />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import FormWithLocalStorage from './form-local-storage';

describe('FormWithLocalStorage Component', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('saves form data to localStorage and retrieves it on reload', () => {
    render(<FormWithLocalStorage />);
    const nameInput = screen.getByLabelText(/Name:/i);
    const emailInput = screen.getByLabelText(/Email:/i);
    const saveButton = screen.getByText(/Save/i);

    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
    fireEvent.click(saveButton);

    expect(localStorage.getItem('formData')).toBe(
      JSON.stringify({ name: 'John Doe', email: 'john@example.com' })
    );
  });
});
`;

const solutionCode = `import React, { useState, useEffect } from 'react';

const FormWithLocalStorage = () => {
  const [formData, setFormData] = useState({ name: '', email: '' });

  useEffect(() => {
    const savedData = localStorage.getItem('formData');
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = () => {
    localStorage.setItem('formData', JSON.stringify(formData));
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-md">
      <h2 className="text-lg font-bold mb-4">Form with Local Storage</h2>
      <div className="mb-4">
        <label htmlFor="name" className="block text-gray-700">
          Name:
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="email" className="block text-gray-700">
          Email:
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
      </div>
      <button
        onClick={handleSave}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Save
      </button>
    </div>
  );
};

export default FormWithLocalStorage;
`;

const starterCode = `import React, { useState, useEffect } from 'react';

const FormWithLocalStorage = () => {
  const [formData, setFormData] = useState({ name: '', email: '' });

  useEffect(() => {
    // TODO: Retrieve form data from localStorage if available
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = () => {
    // TODO: Save form data to localStorage
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-md">
      <h2 className="text-lg font-bold mb-4">Form with Local Storage</h2>
      <div className="mb-4">
        <label htmlFor="name" className="block text-gray-700">
          Name:
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="email" className="block text-gray-700">
          Email:
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
      </div>
      <button
        onClick={handleSave}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Save
      </button>
    </div>
  );
};

export default FormWithLocalStorage;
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
          Build a form that saves data to <code>localStorage</code> and
          retrieves it when the page reloads.
        </p>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Persisting user inputs across sessions.</li>
          <li>• Creating draft forms for users to revisit later.</li>
        </ul>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a form with controlled inputs that saves and retrieves data
          from <code>localStorage</code>.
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
              useEffect
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              localStorage API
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
          <a
            href="https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• MDN Docs: localStorage</span>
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
          Learn how to build a form that persists data to{" "}
          <code>localStorage</code>. This approach ensures that user inputs
          remain saved even if the page is reloaded.
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Setup State Management</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useState</code> to track the form&apos;s input values. This
          enables real-time updates as the user interacts with the form.
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Save Data to Local Storage</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>localStorage.setItem</code> to save the form data. Convert
          the object into a string using <code>JSON.stringify</code>.
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">3️⃣ Retrieve Data on Page Load</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useEffect</code> to load saved data from{" "}
          <code>localStorage</code> when the component mounts. Parse the string
          back into an object using <code>JSON.parse</code>.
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
          <li>
            • Forgetting to handle the case where <code>localStorage</code> is
            empty.
          </li>
          <li>
            • Not converting the object to/from a string properly using{" "}
            <code>JSON</code>.
          </li>
          <li>
            • Overwriting <code>localStorage</code> data unintentionally.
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
    "/App.test.js": { code: appTestCode, readOnly: true },
    "/App.js": { code: appCode, readOnly: true },
    "/form-local-storage.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/form-local-storage.js"],
    activeFile: "/form-local-storage.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
