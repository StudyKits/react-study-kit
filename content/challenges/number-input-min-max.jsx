// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import NumberInputMinMax from './NumberInputMinMax';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-cyan-200">
      <NumberInputMinMax min={1} max={100} />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import NumberInputMinMax from './NumberInputMinMax';

describe('NumberInputMinMax Component', () => {
  test('enforces min and max values', () => {
    render(<NumberInputMinMax min={1} max={10} />);
    const input = screen.getByPlaceholderText(/enter a number/i);

    // Initial state
    fireEvent.change(input, { target: { value: '0' } });
    expect(input.value).toBe('1');

    fireEvent.change(input, { target: { value: '11' } });
    expect(input.value).toBe('10');

    fireEvent.change(input, { target: { value: '5' } });
    expect(input.value).toBe('5');
  });
});
`;

const solutionCode = `import React, { useState } from 'react';

const NumberInputMinMax = ({ min, max }) => {
  const [value, setValue] = useState(min);

  const handleChange = (e) => {
    const num = parseInt(e.target.value, 10);
    if (num >= min && num <= max) {
      setValue(num);
    } else if (num < min) {
      setValue(min);
    } else if (num > max) {
      setValue(max);
    }
  };

  return (
    <div className="w-80 space-y-3 text-center">
      <input
        type="number"
        value={value}
        onChange={handleChange}
        placeholder="Enter a number"
        className="w-full p-2 border rounded"
      />
      <p className="text-sm text-gray-600">
        Enter a number between {min} and {max}.
      </p>
    </div>
  );
};

export default NumberInputMinMax;
`;

const starterCode = `import React, { useState } from 'react';

const NumberInputMinMax = ({ min, max }) => {
  const [value, setValue] = useState(min); // Initialize state with the minimum value

  const handleChange = (e) => {
    const num = parseInt(e.target.value, 10);
    // TODO: Update value to enforce min and max constraints
  };

  return (
    <div className="w-80 space-y-3 text-center">
      <input
        type="number"
        value={value} // TODO: Bind the value to state
        onChange={handleChange} // TODO: Handle input changes
        placeholder="Enter a number"
        className="w-full p-2 border rounded"
      />
      <p className="text-sm text-gray-600">
        Enter a number between {min} and {max}.
      </p>
    </div>
  );
};

export default NumberInputMinMax;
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
          Create a number input field that enforces minimum and maximum values.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>
            • Limiting user input within a valid range (e.g., age or quantity).
          </li>
          <li>• Preventing invalid data in forms.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement the <strong>NumberInputMinMax</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Use <code>useState</code> to manage the input value.
          </li>
          <li>
            Ensure the input value stays within the provided min and max range.
          </li>
          <li>Update the state dynamically as the user types.</li>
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
              Validation Logic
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
            href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/number"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• MDN: HTML Input Number</span>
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
          A number input field with enforced minimum and maximum values helps
          maintain data integrity. Here’s how to build it:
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
          <li>
            • Provide helpful feedback for invalid inputs (e.g., &ldquo;Number
            must be between 1 and 100&rdquo;).
          </li>
          <li>
            • Use <code>parseInt</code> or <code>Number</code> to safely convert
            input values.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Watch Out For</h4>
        <ul className="ml-6 space-y-2 text-sm text-muted-foreground">
          <li>• Forgetting to handle non-numeric inputs or empty fields.</li>
          <li>• Hardcoding min and max values instead of using props.</li>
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
    "/NumberInputMinMax.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/NumberInputMinMax.js"],
    activeFile: "/NumberInputMinMax.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
