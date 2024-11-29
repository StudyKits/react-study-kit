// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import ConditionalInputs from './conditional-inputs';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-blue-200">
      <h1 className="text-2xl font-bold mb-4">Conditional Inputs</h1>
      <ConditionalInputs />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ConditionalInputs from './conditional-inputs';

describe('ConditionalInputs Component', () => {
  test('renders inputs conditionally based on selection', () => {
    render(<ConditionalInputs />);
    const select = screen.getByLabelText(/Choose an option:/i);

    // Initially no inputs
    expect(screen.queryByLabelText(/Option A Input:/i)).not.toBeInTheDocument();
    expect(screen.queryByLabelText(/Option B Input:/i)).not.toBeInTheDocument();

    // Select Option A
    fireEvent.change(select, { target: { value: 'A' } });
    expect(screen.getByLabelText(/Option A Input:/i)).toBeInTheDocument();
    expect(screen.queryByLabelText(/Option B Input:/i)).not.toBeInTheDocument();

    // Select Option B
    fireEvent.change(select, { target: { value: 'B' } });
    expect(screen.getByLabelText(/Option B Input:/i)).toBeInTheDocument();
    expect(screen.queryByLabelText(/Option A Input:/i)).not.toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const ConditionalInputs = () => {
  const [selectedOption, setSelectedOption] = useState('');

  const handleOptionChange = (e) => {
    setSelectedOption(e.target.value);
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-sm">
      <label htmlFor="options" className="block mb-2 text-gray-700">
        Choose an option:
      </label>
      <select
        id="options"
        value={selectedOption}
        onChange={handleOptionChange}
        className="w-full p-2 border rounded mb-4"
      >
        <option value="">-- Select --</option>
        <option value="A">Option A</option>
        <option value="B">Option B</option>
      </select>
      {selectedOption === 'A' && (
        <div>
          <label htmlFor="optionA" className="block mb-2 text-gray-700">
            Option A Input:
          </label>
          <input
            type="text"
            id="optionA"
            className="w-full p-2 border rounded mb-4"
            placeholder="Enter value for A"
          />
        </div>
      )}
      {selectedOption === 'B' && (
        <div>
          <label htmlFor="optionB" className="block mb-2 text-gray-700">
            Option B Input:
          </label>
          <input
            type="text"
            id="optionB"
            className="w-full p-2 border rounded mb-4"
            placeholder="Enter value for B"
          />
        </div>
      )}
    </div>
  );
};

export default ConditionalInputs;
`;

const starterCode = `import React, { useState } from 'react';

const ConditionalInputs = () => {
  const [selectedOption, setSelectedOption] = useState('');

  const handleOptionChange = (e) => {
    setSelectedOption(e.target.value);
  };

  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-sm">
      <label htmlFor="options" className="block mb-2 text-gray-700">
        Choose an option:
      </label>
      <select
        id="options"
        value={selectedOption}
        onChange={handleOptionChange}
        className="w-full p-2 border rounded mb-4"
      >
        <option value="">-- Select --</option>
        <option value="A">Option A</option>
        <option value="B">Option B</option>
      </select>
      {/* TODO: Conditionally render inputs for Option A and Option B */}
    </div>
  );
};

export default ConditionalInputs;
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
          Build a component that conditionally renders input fields based on a
          user’s selection in a dropdown menu.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Dynamic forms with context-specific inputs.</li>
          <li>• User-friendly workflows for gathering conditional data.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement the logic to display an input field for Option A or Option B
          based on the selected value from the dropdown menu.
        </p>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              Conditional Rendering
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              useState Hook
            </code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/conditional-rendering"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Conditional Rendering</span>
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
          The solution dynamically renders input fields based on the dropdown
          selection. By leveraging the <code>useState</code> hook, we track the
          selected option and conditionally display corresponding inputs.
        </p>
      </div>

      {/* Step Breakdown */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Track Selected Option</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the <code>useState</code> hook to store the user’s dropdown
          selection. This value determines which input field to display.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">2️⃣ Implement Conditional Rendering</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use conditional rendering with <code>if</code> statements or the
          ternary operator to display an input field specific to the selected
          option.
        </p>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium">3️⃣ Connect to the DOM</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Render a dropdown and dynamically display the corresponding input
          field in real time as the user interacts with the component.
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
        <ul className="ml-4 list-disc text-muted-foreground">
          <li>• Forgetting to initialize the state with a default value.</li>
          <li>• Not handling an empty or unselected state correctly.</li>
          <li>
            • Using complex conditional logic instead of a simple approach.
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
    "/conditional-inputs.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/conditional-inputs.js"],
    activeFile: "/conditional-inputs.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
