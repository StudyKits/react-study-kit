// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import LivePreviewInput from './LivePreviewInput';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-teal-200">
      <LivePreviewInput />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import LivePreviewInput from './LivePreviewInput';

describe('LivePreviewInput Component', () => {
  test('displays live preview of entered text', () => {
    render(<LivePreviewInput />);
    const input = screen.getByPlaceholderText(/type something/i);
    const preview = screen.getByTestId('preview');

    // Initial state
    expect(preview.textContent).toBe('');

    // Type text
    fireEvent.change(input, { target: { value: 'Hello, React!' } });
    expect(preview.textContent).toBe('Hello, React!');
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const LivePreviewInput = () => {
  const [text, setText] = useState('');

  const handleChange = (e) => {
    setText(e.target.value);
  };

  return (
    <div className="w-80 space-y-4 text-center">
      <input
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="Type something..."
        className="w-full p-2 border rounded"
      />
      <div
        data-testid="preview"
        className="p-3 border rounded bg-gray-100 text-gray-800"
      >
        {text}
      </div>
    </div>
  );
};

export default LivePreviewInput;
`;

const starterCode = `import React, { useState } from 'react';

const LivePreviewInput = () => {
  const [text, setText] = useState(''); // State to track input value

  const handleChange = (e) => {
    const value = e.target.value;
    // TODO: Update state with the entered text
  };

  return (
    <div className="w-80 space-y-4 text-center">
      <input
        type="text"
        value={text} // TODO: Bind input value to state
        onChange={handleChange} // TODO: Handle input changes
        placeholder="Type something..."
        className="w-full p-2 border rounded"
      />
      <div
        data-testid="preview"
        className="p-3 border rounded bg-gray-100 text-gray-800"
      >
        {/* TODO: Display the live preview of the text */}
      </div>
    </div>
  );
};

export default LivePreviewInput;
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
          Create a text input field where the entered text is displayed live in
          a preview below the field.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Live previews for text-based editors or forms.</li>
          <li>• Instant feedback for user input in applications.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement the <strong>LivePreviewInput</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Use <code>useState</code> to manage the input value.
          </li>
          <li>Update the preview dynamically as the user types.</li>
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
            href="https://react.dev/reference/react/useState"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: useState Hook</span>
          </a>
          <a
            href="https://react.dev/learn/responding-to-events"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Event Handling Guide</span>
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
          A live preview enhances the user experience by instantly reflecting
          changes. Here’s how to implement it step by step:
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
          <li>• Keep the placeholder text clear to guide user input.</li>
          <li>• Ensure the preview area is styled for readability.</li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Watch Out For</h4>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>• Forgetting to update the state on input change.</li>
          <li>• Allowing non-string values to be stored in the state.</li>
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
    "/LivePreviewInput.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/LivePreviewInput.js"],
    activeFile: "/LivePreviewInput.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
