// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import AutoFillInput from './AutoFillInput';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-teal-100 to-cyan-300">
      <AutoFillInput />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import AutoFillInput from './AutoFillInput';

describe('AutoFillInput Component', () => {
  test('suggests predefined value when typing', () => {
    render(<AutoFillInput />);
    const inputField = screen.getByPlaceholderText(/type here/i);
    const suggestion = screen.getByTestId('suggestion');

    fireEvent.change(inputField, { target: { value: 'Tes' } });
    expect(suggestion).toHaveTextContent('Test');
  });

  test('clears suggestion when input is cleared', () => {
    render(<AutoFillInput />);
    const inputField = screen.getByPlaceholderText(/type here/i);
    const suggestion = screen.getByTestId('suggestion');

    fireEvent.change(inputField, { target: { value: 'Tes' } });
    expect(suggestion).toHaveTextContent('Test');

    fireEvent.change(inputField, { target: { value: '' } });
    expect(suggestion).toBeEmptyDOMElement();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const predefinedValue = 'Test';

const AutoFillInput = () => {
  const [inputValue, setInputValue] = useState('');
  const [suggestion, setSuggestion] = useState('');

  const handleChange = (e) => {
    const value = e.target.value;
    setInputValue(value);

    if (value && predefinedValue.startsWith(value)) {
      setSuggestion(predefinedValue);
    } else {
      setSuggestion('');
    }
  };

  return (
    <div className="w-80 p-6 bg-white rounded-lg shadow-md space-y-4">
      <input
        type="text"
        value={inputValue}
        onChange={handleChange}
        placeholder="Type here"
        className="w-full p-2 border rounded"
      />
      <p
        data-testid="suggestion"
        className="text-gray-500 italic mt-2"
      >
        {suggestion}
      </p>
    </div>
  );
};

export default AutoFillInput;
`;

const starterCode = `import React, { useState } from 'react';

const predefinedValue = 'Test';

const AutoFillInput = () => {
  const [inputValue, setInputValue] = useState('');
  const [suggestion, setSuggestion] = useState('');

  const handleChange = (e) => {
    // TODO: Update the inputValue and suggestion states dynamically
  };

  return (
    <div className="w-80 p-6 bg-white rounded-lg shadow-md space-y-4">
      <input
        type="text"
        value={inputValue}
        onChange={handleChange}
        placeholder="Type here"
        className="w-full p-2 border rounded"
      />
      <p
        data-testid="suggestion"
        className="text-gray-500 italic mt-2"
      >
        {/* TODO: Display suggestion dynamically */}
      </p>
    </div>
  );
};

export default AutoFillInput;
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
          Create an input field with an auto-fill feature that suggests a
          predefined value when the user starts typing.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Enhancing user experience with auto-suggestions.</li>
          <li>• Implementing predictive text or search functionality.</li>
          <li>• Reducing user errors by providing guided input.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>Build an input field to accept user input.</li>
          <li>Display a suggestion dynamically as the user types.</li>
          <li>
            Clear the suggestion when the input is empty or doesn’t match.
          </li>
        </ul>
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
              Dynamic Updates
            </code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/reference/react/useState"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: useState Hook</span>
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
          Learn how to implement an auto-fill feature in an input field using
          React&apos;s state management.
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
          <li>• Add multiple predefined values for better user experience.</li>
          <li>• Use regex to match patterns for advanced suggestions.</li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Watch Out For</h4>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>
            • Forgetting to reset the suggestion when the input is cleared.
          </li>
          <li>
            • Not handling edge cases where the input doesn&apos;t match any
            suggestion.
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
    "/AutoFillInput.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/AutoFillInput.js"],
    activeFile: "/AutoFillInput.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
