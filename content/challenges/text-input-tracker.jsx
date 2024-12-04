// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import TextTracker from './TextTracker';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-indigo-200">
      <TextTracker />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import TextTracker from './TextTracker';

describe('TextTracker Component', () => {
  test('tracks and displays input text dynamically', () => {
    render(<TextTracker />);
    const inputField = screen.getByPlaceholderText(/Type something.../);
    const displayText = screen.getByText(/You typed:/);

    fireEvent.change(inputField, { target: { value: 'Hello, world!' } });
    expect(displayText).toHaveTextContent('You typed: Hello, world!');
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const TextTracker = () => {
  const [text, setText] = useState('');

  const handleChange = (event) => {
    setText(event.target.value);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md text-center border border-gray-300">
      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={handleChange}
        className="mb-4 px-4 py-2 border border-gray-300 rounded w-full"
      />
      <p className="text-gray-700 font-medium">You typed: {text}</p>
    </div>
  );
};

export default TextTracker;
`;

const starterCode = `import React, { useState } from 'react';

// TextTracker Component
const TextTracker = () => {
  // Step 1: Set up state to track the text input
  const [text, setText] = useState('');

  // TODO: Implement the onChange handler to update state with input value
  return (
    <div className="p-6 bg-white rounded-lg shadow-md text-center border border-gray-300">
      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={() => {}}
        className="mb-4 px-4 py-2 border border-gray-300 rounded w-full"
      />
      <p className="text-gray-700 font-medium">You typed: {text}</p>
    </div>
  );
};

export default TextTracker;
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
          Learn how to track user input in real time using the{" "}
          <code>useState</code> hook. Update the <strong>TextTracker</strong>{" "}
          component to display the text being typed.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Building live search or auto-complete features.</li>
          <li>• Tracking form input for user interactions.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>TextTracker</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Use <code>useState</code> to track the text input value.
          </li>
          <li>Display the current input dynamically below the text field.</li>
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
            <code className="px-1 py-0.5 text-sm">Event Handlers</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Controlled Components</span>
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
          Tracking input dynamically involves linking the value of an input
          field to a state variable using the <code>useState</code> hook. Let’s
          break down how <strong>TextTracker</strong> accomplishes this.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Setting Up State</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>useState</code> to track the current value of the text
          input:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const [text, setText] = useState('');`}</code>
        </div>

        <h4 className="font-medium">2️⃣ Updating State on Input</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Write an <code>onChange</code> handler to update the state whenever
          the user types in the input field:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`const handleChange = (event) => setText(event.target.value);`}</code>
        </div>

        <h4 className="font-medium">3️⃣ Linking State to the UI</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use the state variable to dynamically display the user’s input below
          the text field:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`<p>You typed: {text}</p>`}</code>
        </div>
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

      {/* Pro Tips */}
      <div className="space-y-3">
        <h4 className="font-medium">💡 Pro Tips</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Validate user input to avoid unexpected behavior.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Provide a placeholder text for better UX.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to initialize the state variable with an empty string.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Not linking the input value to the state variable properly.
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
    "/TextTracker.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/TextTracker.js"],
    activeFile: "/TextTracker.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
