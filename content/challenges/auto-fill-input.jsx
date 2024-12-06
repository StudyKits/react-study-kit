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
          Let’s explore how to create an input field with an auto-fill feature
          step by step.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Setting Up the State</h4>
        <div className="ml-4 rounded-lg bg-blue-50 p-4">
          <pre className="text-sm">
            <code>{`const [inputValue, setInputValue] = useState('');
const [suggestion, setSuggestion] = useState('');`}</code>
          </pre>
          <p className="mt-2 text-sm text-muted-foreground">
            We&apos;re using <code>useState</code> to manage two pieces of
            information: the current value the user has typed (
            <code>inputValue</code>) and the suggestion we want to display (
            <code>suggestion</code>). Think of these as
            &ldquo;scratchpads&rdquo; where we store and update the user&apos;s
            typing and our prediction.
          </p>
        </div>

        <h4 className="font-medium">2️⃣ Handling User Input</h4>
        <div className="ml-4 rounded-lg bg-blue-50 p-4">
          <pre className="text-sm">
            <code>{`const handleChange = (e) => {
  const value = e.target.value;
  setInputValue(value);
};`}</code>
          </pre>
          <p className="mt-2 text-sm text-muted-foreground">
            The <code>handleChange</code> function runs every time the user
            types something in the input field. The
            <code>e.target.value</code> gives us the current text, which we
            store in <code>inputValue</code> using
            <code>setInputValue</code>. This ensures that React knows what the
            user typed.
          </p>
        </div>

        <h4 className="font-medium">3️⃣ Implementing the Auto-Fill Logic</h4>
        <div className="ml-4 rounded-lg bg-blue-50 p-4">
          <pre className="text-sm">
            <code>{`if (value && predefinedValue.startsWith(value)) {
  setSuggestion(predefinedValue);
} else {
  setSuggestion('');
}`}</code>
          </pre>
          <p className="mt-2 text-sm text-muted-foreground">
            Here&apos;s the &ldquo;smart&rdquo; part! We check if the current
            input matches the beginning of a predefined value (in this case,
            &ldquo;Test&rdquo;). If it does, we show the predefined value as the
            suggestion. Otherwise, we clear the suggestion. It&apos;s like
            saying, &ldquo;Does what you typed match the start of a word I
            know?&rdquo;
          </p>
        </div>

        <h4 className="font-medium">4️⃣ Rendering the Input and Suggestion</h4>
        <div className="ml-4 rounded-lg bg-blue-50 p-4">
          <pre className="text-sm">
            <code>{`<input
  type="text"
  value={inputValue}
  onChange={handleChange}
  placeholder="Type here"
  className="w-full p-2 border rounded"
/>
<p data-testid="suggestion" className="text-gray-500 italic mt-2">
  {suggestion}
</p>`}</code>
          </pre>
          <p className="mt-2 text-sm text-muted-foreground">
            Finally, we display the input field and the suggestion text. The
            input’s <code>value</code> is tied to <code>inputValue</code>,
            meaning it always shows what the user has typed. The suggestion
            paragraph displays whatever is stored in <code>suggestion</code>.
          </p>
        </div>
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
          <li>
            • Try adding more predefined values and offering multiple
            suggestions.
          </li>
          <li>
            • Use a dropdown for suggestions to give the user more options.
          </li>
          <li>
            • Validate the input to handle case sensitivity or special
            characters.
          </li>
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
            • Not handling inputs that partially match but don’t start the word.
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
    visibleFiles: ["/AutoFillInput.js", "/App.js"],
    activeFile: "/AutoFillInput.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
