// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import MultiStepFormWithNavigation from './multi-step-form-with-navigation';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-100 to-purple-200">
      <h1 className="text-2xl font-bold mb-4">Multi-Step Form with Navigation</h1>
      <MultiStepFormWithNavigation />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import MultiStepFormWithNavigation from './multi-step-form-with-navigation';

describe('MultiStepFormWithNavigation Component', () => {
  test('renders the first step initially', () => {
    render(<MultiStepFormWithNavigation />);
    expect(screen.getByText(/Step 1: Enter your name/i)).toBeInTheDocument();
  });

  test('navigates to the next step when Next is clicked', () => {
    render(<MultiStepFormWithNavigation />);
    fireEvent.click(screen.getByText(/Next/i));
    expect(screen.getByText(/Step 2: Enter your email/i)).toBeInTheDocument();
  });

  test('navigates back to the previous step when Back is clicked', () => {
    render(<MultiStepFormWithNavigation />);
    fireEvent.click(screen.getByText(/Next/i));
    fireEvent.click(screen.getByText(/Back/i));
    expect(screen.getByText(/Step 1: Enter your name/i)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const MultiStepFormWithNavigation = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  const handleNext = () => {
    setCurrentStep((prevStep) => Math.min(prevStep + 1, 2));
  };

  const handleBack = () => {
    setCurrentStep((prevStep) => Math.max(prevStep - 1, 1));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(\`Submitted Data: \${JSON.stringify(formData)}\`);
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-white rounded shadow-md">
      {currentStep === 1 && (
        <div>
          <label htmlFor="name" className="block text-gray-700">
            Step 1: Enter your name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-2 border rounded mb-4"
          />
        </div>
      )}
      {currentStep === 2 && (
        <div>
          <label htmlFor="email" className="block text-gray-700">
            Step 2: Enter your email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-2 border rounded mb-4"
          />
        </div>
      )}
      <div className="flex justify-between">
        {currentStep > 1 && (
          <button
            type="button"
            onClick={handleBack}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
          >
            Back
          </button>
        )}
        {currentStep < 2 && (
          <button
            type="button"
            onClick={handleNext}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Next
          </button>
        )}
        {currentStep === 2 && (
          <button
            type="submit"
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          >
            Submit
          </button>
        )}
      </div>
    </form>
  );
};

export default MultiStepFormWithNavigation;
`;

const starterCode = `import React, { useState } from 'react';

const MultiStepFormWithNavigation = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  const handleNext = () => {
    // TODO: Implement navigation to the next step
  };

  const handleBack = () => {
    // TODO: Implement navigation to the previous step
  };

  const handleChange = (e) => {
    // TODO: Update form data state
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Handle form submission
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-white rounded shadow-md">
      {currentStep === 1 && (
        <div>
          <label htmlFor="name" className="block text-gray-700">
            Step 1: Enter your name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-2 border rounded mb-4"
          />
        </div>
      )}
      {currentStep === 2 && (
        <div>
          <label htmlFor="email" className="block text-gray-700">
            Step 2: Enter your email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-2 border rounded mb-4"
          />
        </div>
      )}
      <div className="flex justify-between">
        {currentStep > 1 && (
          <button
            type="button"
            onClick={handleBack}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
          >
            Back
          </button>
        )}
        {currentStep < 2 && (
          <button
            type="button"
            onClick={handleNext}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Next
          </button>
        )}
        {currentStep === 2 && (
          <button
            type="submit"
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          >
            Submit
          </button>
        )}
      </div>
    </form>
  );
};

export default MultiStepFormWithNavigation;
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
          Build a basic multi-step form with next and back buttons for
          navigation between steps.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Multi-step registration forms.</li>
          <li>• Guided workflows for user inputs.</li>
          <li>• Breaking down forms into manageable steps.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Create a multi-step form with two steps. Use buttons to navigate
          between steps and display the form data upon submission.
        </p>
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
              Event Handling
            </code>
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
      {/* Introduction */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Solution Walkthrough</h3>
        <p className="text-muted-foreground">
          This solution demonstrates how to create a multi-step form where each
          step collects specific data, and the form navigates back and forth
          seamlessly. We&apos;ll use <code>useState</code> to manage the current
          step and input states.
        </p>
      </div>

      {/* Step Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Step Navigation</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useState</code> to keep track of the current step and
          increment or decrement it using buttons.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ State Management</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Maintain form data in state, updating fields dynamically using the
          <code>onChange</code> event handler.
        </p>
      </div>

      {/* Complete Solution */}
      <div className="space-y-3">
        <h4 className="font-medium">🎨 Complete Solution</h4>
        <div className="ml-4">
          <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-lg border p-4">
            <code className="text-sm">{solutionCode}</code>
          </pre>
        </div>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-muted-foreground">
          <li>
            • Forgetting to prevent default form submission with{" "}
            <code>e.preventDefault()</code>.
          </li>
          <li>• Mismanaging state updates across multiple steps.</li>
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
    "/multi-step-form-with-navigation.js": {
      code: starterCode,
      readOnly: false,
    },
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
    visibleFiles: ["/multi-step-form-with-navigation.js"],
    activeFile: "/multi-step-form-with-navigation.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
