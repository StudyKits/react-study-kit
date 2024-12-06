// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import CharacterLimitInput from './CharacterLimitInput';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-100 to-purple-200">
      <CharacterLimitInput maxLength={50} />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import CharacterLimitInput from './CharacterLimitInput';

describe('CharacterLimitInput Component', () => {
  test('enforces character limit and displays remaining characters', () => {
    render(<CharacterLimitInput maxLength={10} />);
    const input = screen.getByPlaceholderText(/type here/i);
    const charCounter = screen.getByText(/10 characters remaining/i);

    // Initial state
    expect(charCounter).toBeInTheDocument();

    // Type within the limit
    fireEvent.change(input, { target: { value: 'React' } });
    expect(input.value).toBe('React');
    expect(screen.getByText(/5 characters remaining/i)).toBeInTheDocument();

    // Type beyond the limit
    fireEvent.change(input, { target: { value: 'React is fun!' } });
    expect(input.value).toBe('React is f');
    expect(screen.getByText(/0 characters remaining/i)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const CharacterLimitInput = ({ maxLength }) => {
  const [inputValue, setInputValue] = useState('');

  const handleChange = (e) => {
    if (e.target.value.length <= maxLength) {
      setInputValue(e.target.value);
    }
  };

  const remainingChars = maxLength - inputValue.length;

  return (
    <div className="w-80 space-y-3 text-center">
      <input
        type="text"
        value={inputValue}
        onChange={handleChange}
        placeholder="Type here..."
        className="w-full p-2 border rounded"
      />
      <p className="text-sm text-gray-600">{remainingChars} characters remaining</p>
    </div>
  );
};

export default CharacterLimitInput;
`;

const starterCode = `import React, { useState } from 'react';

const CharacterLimitInput = ({ maxLength }) => {
  const [inputValue, setInputValue] = useState(''); // State to track input value

  const handleChange = (e) => {
    // TODO: Update the inputValue state if the input's length is within maxLength
  };

  const remainingChars = maxLength - inputValue.length; // Calculate remaining characters

  return (
    <div className="w-80 space-y-3 text-center">
      <input
        type="text"
        value={inputValue} // TODO: Bind input value to state
        onChange={handleChange} // TODO: Handle input changes
        placeholder="Type here..."
        className="w-full p-2 border rounded"
      />
      <p className="text-sm text-gray-600">{remainingChars} characters remaining</p>
    </div>
  );
};

export default CharacterLimitInput;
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
          Create an input field that enforces a maximum character limit and
          displays the remaining characters.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>
            • Text fields with strict character limits (e.g., tweets, SMS).
          </li>
          <li>• Form inputs requiring precise data entry limits.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement the <strong>CharacterLimitInput</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Use <code>useState</code> to manage the input value.
          </li>
          <li>Enforce a maximum character limit.</li>
          <li>Display the remaining characters dynamically.</li>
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
              Dynamic State Updates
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
          A character limit input field ensures the user does not exceed the
          allowed length. Here&apos;s how to implement it:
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
          <li>• Provide clear visual feedback for remaining characters.</li>
          <li>
            • Ensure the input field is accessible with proper ARIA attributes.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Watch Out For</h4>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>
            • Forgetting to validate the input length before updating state.
          </li>
          <li>• Not initializing the state correctly with an empty value.</li>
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
    "/CharacterLimitInput.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/CharacterLimitInput.js", "/App.js"],
    activeFile: "/CharacterLimitInput.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
