// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import Button from './Button';

const App = () => {
  const isPrimary = true;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-teal-200">
      <Button label="Click Me" isPrimary={isPrimary} />
      <Button label="Secondary Action" isPrimary={false} />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Button from './Button';

describe('Button Component', () => {
  test('renders primary button with correct class', () => {
    render(<Button label="Primary" isPrimary={true} />);
    const button = screen.getByText(/Primary/);
    expect(button).toHaveClass('bg-blue-500');
  });

  test('renders secondary button with correct class', () => {
    render(<Button label="Secondary" isPrimary={false} />);
    const button = screen.getByText(/Secondary/);
    expect(button).toHaveClass('bg-gray-500');
  });
});
`;

const solutionCode = `import React from 'react';

const Button = ({ label, isPrimary }) => {
  return (
    <button
      className={\`px-4 py-2 rounded text-white font-semibold transition duration-300 \${isPrimary ? 'bg-blue-500 hover:bg-blue-600' : 'bg-gray-500 hover:bg-gray-600'}\`}
    >
      {label}
    </button>
  );
};

export default Button;
`;

const starterCode = `import React from 'react';

// Button Component
const Button = ({ label, isPrimary }) => {
  // TODO: Add a dynamic className based on the isPrimary prop
  return <button>{label}</button>;
};

export default Button;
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
          Learn how to set and use dynamic attributes in JSX. Update the{" "}
          <strong>Button</strong> component to change its style dynamically
          based on props.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>
            • Styling buttons or components dynamically based on state or props.
          </li>
          <li>• Customizing components for reuse across different contexts.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>Button</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Use the <code>isPrimary</code> prop to apply different styles.
          </li>
          <li>
            Set a dynamic <code>className</code> based on the{" "}
            <code>isPrimary</code> value.
          </li>
          <li>
            Ensure the button displays the <code>label</code> prop correctly.
          </li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Dynamic Attributes</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Class Names</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/passing-props-to-a-component"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Passing Props to a Component</span>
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
          JSX attributes allow developers to pass static or dynamic values to
          components for greater flexibility. Let’s explore how{" "}
          <strong>Button</strong> uses attributes effectively.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Understanding JSX Attributes</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          JSX attributes are similar to HTML attributes but can also accept
          JavaScript expressions. For example, a className can be conditionally
          set based on props.
        </p>

        <h4 className="font-medium">2️⃣ Dynamic Styling with Props</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          In this challenge, the <code>isPrimary</code> prop determines the
          button’s color. A ternary operator dynamically applies the correct
          class.
        </p>

        <h4 className="font-medium">3️⃣ Combining Classes</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use template literals to combine static and dynamic classes. For
          example:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">
            className={`static-class ${isPrimary ? "dynamic-class" : ""}`}
          </code>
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
            Use template literals for clean, conditional class management.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Test components with different props to ensure styling works as
            expected.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to handle undefined props, which can break the component.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Overwriting static classes with incorrect logic.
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
    "/Button.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/Button.js"],
    activeFile: "/Button.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
