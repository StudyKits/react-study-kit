// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import TextTransformationInput from './TextTransformationInput';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-blue-300">
      <TextTransformationInput />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import TextTransformationInput from './TextTransformationInput';

describe('TextTransformationInput Component', () => {
  test('transforms text dynamically based on selected transformation type', () => {
    render(<TextTransformationInput />);
    const inputField = screen.getByPlaceholderText(/enter text/i);
    const dropdown = screen.getByTestId('transformation-type');
    const output = screen.getByTestId('transformed-output');

    fireEvent.change(inputField, { target: { value: 'hello' } });
    fireEvent.change(dropdown, { target: { value: 'uppercase' } });
    expect(output).toHaveTextContent('HELLO');

    fireEvent.change(dropdown, { target: { value: 'lowercase' } });
    expect(output).toHaveTextContent('hello');
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const TextTransformationInput = () => {
  const [text, setText] = useState('');
  const [transformation, setTransformation] = useState('none');

  const handleInputChange = (e) => setText(e.target.value);

  const handleTransformationChange = (e) => setTransformation(e.target.value);

  const getTransformedText = () => {
    if (transformation === 'uppercase') {
      return text.toUpperCase();
    }
    if (transformation === 'lowercase') {
      return text.toLowerCase();
    }
    return text;
  };

  return (
    <div className="w-80 p-6 bg-white rounded-lg shadow-md space-y-4">
      <input
        type="text"
        value={text}
        onChange={handleInputChange}
        placeholder="Enter text"
        className="w-full p-2 border rounded"
      />
      <select
        value={transformation}
        onChange={handleTransformationChange}
        data-testid="transformation-type"
        className="w-full p-2 border rounded"
      >
        <option value="none">None</option>
        <option value="uppercase">Uppercase</option>
        <option value="lowercase">Lowercase</option>
      </select>
      <p
        data-testid="transformed-output"
        className="text-gray-700 mt-4 p-2 border rounded bg-gray-50"
      >
        {getTransformedText()}
      </p>
    </div>
  );
};

export default TextTransformationInput;
`;

const starterCode = `import React, { useState } from 'react';

const TextTransformationInput = () => {
  const [text, setText] = useState('');
  const [transformation, setTransformation] = useState('none');

  const handleInputChange = (e) => {
    // TODO: Update the state with the entered text
  };

  const handleTransformationChange = (e) => {
    // TODO: Update the transformation type based on the selected option
  };

  const getTransformedText = () => {
    // TODO: Return the transformed text based on the selected transformation type
  };

  return (
    <div className="w-80 p-6 bg-white rounded-lg shadow-md space-y-4">
      <input
        type="text"
        value={text}
        onChange={handleInputChange}
        placeholder="Enter text"
        className="w-full p-2 border rounded"
      />
      <select
        value={transformation}
        onChange={handleTransformationChange}
        data-testid="transformation-type"
        className="w-full p-2 border rounded"
      >
        <option value="none">None</option>
        <option value="uppercase">Uppercase</option>
        <option value="lowercase">Lowercase</option>
      </select>
      <p
        data-testid="transformed-output"
        className="text-gray-700 mt-4 p-2 border rounded bg-gray-50"
      >
        {/* TODO: Display the transformed text */}
      </p>
    </div>
  );
};

export default TextTransformationInput;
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
          Create an input field where the entered text dynamically transforms
          (e.g., uppercase, lowercase) based on the selected transformation
          type.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Formatting text inputs in form fields.</li>
          <li>• Allowing users to preview text transformations.</li>
          <li>• Enhancing user experience in text-heavy applications.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>Build an input field to accept user text.</li>
          <li>Add a dropdown to select the transformation type.</li>
          <li>Display the transformed text dynamically as the user types.</li>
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
          Learn how to transform text dynamically using React&apos;s state
          management and controlled components.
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
          <li>• Use a dropdown for better user interaction and clarity.</li>
          <li>• Add more transformation options for extended functionality.</li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Watch Out For</h4>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>• Forgetting to handle edge cases like empty inputs.</li>
          <li>• Not resetting state properly between transformations.</li>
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
    "/TextTransformationInput.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/TextTransformationInput.js"],
    activeFile: "/TextTransformationInput.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
