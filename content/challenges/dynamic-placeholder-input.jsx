// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import DynamicPlaceholderInput from './DynamicPlaceholderInput';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-100 to-indigo-200">
      <DynamicPlaceholderInput />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import DynamicPlaceholderInput from './DynamicPlaceholderInput';

describe('DynamicPlaceholderInput Component', () => {
  test('changes placeholder dynamically based on state', () => {
    render(<DynamicPlaceholderInput />);
    const input = screen.getByRole('textbox');

    // Check initial placeholder
    expect(input.placeholder).toBe('Start typing...');

    // Type text
    fireEvent.change(input, { target: { value: 'Hello' } });
    expect(input.placeholder).toBe('Keep typing...');

    // Clear input
    fireEvent.change(input, { target: { value: '' } });
    expect(input.placeholder).toBe('Start typing...');
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const DynamicPlaceholderInput = () => {
  const [text, setText] = useState('');

  const handleChange = (e) => {
    setText(e.target.value);
  };

  const getPlaceholder = () => {
    return text.length === 0 ? 'Start typing...' : 'Keep typing...';
  };

  return (
    <div className="w-80 text-center space-y-4">
      <input
        type="text"
        value={text}
        onChange={handleChange}
        placeholder={getPlaceholder()}
        className="w-full p-2 border rounded"
      />
      <p className="text-sm text-gray-600">
        Current input: <strong>{text}</strong>
      </p>
    </div>
  );
};

export default DynamicPlaceholderInput;
`;

const starterCode = `import React, { useState } from 'react';

const DynamicPlaceholderInput = () => {
  const [text, setText] = useState(''); // Initialize state to track input value

  const handleChange = (e) => {
    // TODO: Update state with the entered value
  };

  const getPlaceholder = () => {
    // TODO: Return "Start typing..." if text is empty, otherwise "Keep typing..."
  };

  return (
    <div className="w-80 text-center space-y-4">
      <input
        type="text"
        value={text} // TODO: Bind value to state
        onChange={handleChange} // TODO: Handle input changes
        placeholder={getPlaceholder()} // TODO: Dynamically set placeholder
        className="w-full p-2 border rounded"
      />
      <p className="text-sm text-gray-600">
        Current input: <strong>{text}</strong>
      </p>
    </div>
  );
};

export default DynamicPlaceholderInput;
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
          Build an input field with a dynamic placeholder that changes based on
          state.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Enhancing user experience with contextual hints.</li>
          <li>• Dynamic feedback based on user interactions.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement the <strong>DynamicPlaceholderInput</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Use <code>useState</code> to track input value.
          </li>
          <li>Change the placeholder dynamically based on the state.</li>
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
              Conditional Rendering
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
          Dynamic placeholders provide real-time feedback to users, making
          interfaces more intuitive. Here’s how to implement one step by step:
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
          <li>• Use descriptive placeholders that guide users effectively.</li>
          <li>• Style the placeholder text for better visibility.</li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Watch Out For</h4>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>• Forgetting to handle empty input values correctly.</li>
          <li>• Overcomplicating the logic for placeholder updates.</li>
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
    "/DynamicPlaceholderInput.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/DynamicPlaceholderInput.js"],
    activeFile: "/DynamicPlaceholderInput.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
