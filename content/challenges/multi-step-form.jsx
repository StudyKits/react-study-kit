// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import MultiStepForm from './MultiStepForm';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-pink-100 to-purple-200">
      <MultiStepForm />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import MultiStepForm from './MultiStepForm';

describe('MultiStepForm Component', () => {
  test('navigates through steps and validates user inputs', () => {
    render(<MultiStepForm />);
    const nextButton = screen.getByText(/Next/);
    const submitButton = screen.queryByText(/Submit/);

    // Step 1: Check navigation to Step 2
    fireEvent.click(nextButton);
    expect(screen.getByText(/Step 2/)).toBeInTheDocument();

    // Step 2: Navigate to Step 3
    fireEvent.click(nextButton);
    expect(screen.getByText(/Step 3/)).toBeInTheDocument();

    // Step 3: Check submit button availability
    expect(submitButton).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const MultiStepForm = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    email: '',
  });

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
  };

  return (
    <div className="w-full max-w-md p-6 bg-white rounded shadow-md">
      <h1 className="text-2xl font-bold text-center mb-4">Multi-Step Form</h1>
      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <div>
            <label className="block mb-2 text-gray-700">Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
            />
          </div>
        )}
        {step === 2 && (
          <div>
            <label className="block mb-2 text-gray-700">Age:</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
            />
          </div>
        )}
        {step === 3 && (
          <div>
            <label className="block mb-2 text-gray-700">Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
            />
          </div>
        )}
        <div className="mt-4 flex justify-between">
          {step > 1 && (
            <button
              type="button"
              onClick={prevStep}
              className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              Previous
            </button>
          )}
          {step < 3 ? (
            <button
              type="button"
              onClick={nextStep}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Next
            </button>
          ) : (
            <button
              type="submit"
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
            >
              Submit
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default MultiStepForm;
`;

const starterCode = `import React, { useState } from 'react';

// MultiStepForm Component
const MultiStepForm = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    email: '',
  });

  const nextStep = () => {
    // TODO: Increment the step, but ensure it doesn't exceed the last step
  };

  const prevStep = () => {
    // TODO: Decrement the step, but ensure it doesn't go below the first step
  };

  const handleChange = (e) => {
    // TODO: Update formData state based on input changes
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Handle final submission
  };

  return (
    <div className="w-full max-w-md p-6 bg-white rounded shadow-md">
      <h1 className="text-2xl font-bold text-center mb-4">Multi-Step Form</h1>
      <form onSubmit={handleSubmit}>
        {/* TODO: Render form fields based on the current step */}
        <div className="mt-4 flex justify-between">
          {/* TODO: Render Previous and Next/Submit buttons conditionally */}
        </div>
      </form>
    </div>
  );
};

export default MultiStepForm;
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
          Build a multi-step form where users can navigate between steps, input
          data, and submit the final result.
        </p>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Multi-step checkout forms in e-commerce.</li>
          <li>• Registration or onboarding processes.</li>
          <li>• Breaking complex forms into manageable steps.</li>
        </ul>
      </div>
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>MultiStepForm</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>Render different fields for each step.</li>
          <li>Allow navigation between steps using buttons.</li>
          <li>Submit the form when all steps are complete.</li>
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
          Multi-step forms are essential for simplifying complex user input
          flows. Here’s how to build one:
        </p>
      </div>
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Managing Steps</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use a state variable to track the current step and update it based on
          user navigation:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const [step, setStep] = useState(1);`}</code>
        </div>
        <h4 className="font-medium">2️⃣ Handling Navigation</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Implement <code>nextStep</code> and <code>prevStep</code> functions to
          navigate between steps:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const nextStep = () => {
  if (step < 3) setStep(step + 1);
};`}</code>
        </div>
        <h4 className="font-medium">3️⃣ Dynamic Form Rendering</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use conditional rendering to display different inputs for each step:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`{step === 1 && <input name="name" />}
{step === 2 && <input name="age" />}
{step === 3 && <input name="email" />}`}</code>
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
    "/MultiStepForm.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/MultiStepForm.js"],
    activeFile: "/MultiStepForm.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
