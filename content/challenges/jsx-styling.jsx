// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import StyledBox from './StyledBox';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-100 to-blue-200">
      <StyledBox color="blue" size="large" />
      <StyledBox color="green" size="small" />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import StyledBox from './StyledBox';

describe('StyledBox Component', () => {
  test('renders boxes with correct inline and class-based styles', () => {
    render(<StyledBox color="blue" size="large" />);
    const box = screen.getByText(/This is a blue box/);
    expect(box).toHaveStyle('background-color: blue');
    expect(box).toHaveClass('w-64 h-64');

    render(<StyledBox color="green" size="small" />);
    const smallBox = screen.getByText(/This is a green box/);
    expect(smallBox).toHaveStyle('background-color: green');
    expect(smallBox).toHaveClass('w-32 h-32');
  });
});
`;

const solutionCode = `import React from 'react';

const StyledBox = ({ color, size }) => {
  const sizes = {
    small: 'w-32 h-32',
    large: 'w-64 h-64',
  };

  return (
    <div
      className={\`rounded shadow-md border flex items-center justify-center text-white font-bold \${sizes[size]}\`}
      style={{ backgroundColor: color }}
    >
      This is a {color} box
    </div>
  );
};

export default StyledBox;
`;

const starterCode = `import React from 'react';

// StyledBox Component
const StyledBox = ({ color, size }) => {
  // TODO: Apply both inline and class-based styles dynamically
  return <div>This is a box</div>;
};

export default StyledBox;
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
          Learn how to combine inline styles and class-based styles in JSX.
          Update the <strong>StyledBox</strong> component to apply both
          dynamically based on props.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Customizing components based on user input or props.</li>
          <li>• Dynamically styling UI elements for responsive designs.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>StyledBox</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Use the <code>color</code> prop to set an inline background color.
          </li>
          <li>
            Use the <code>size</code> prop to apply class-based size styles.
          </li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Inline Styles</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Dynamic Class Names</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/conditional-rendering#rendering-nothing-with-null"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Styling and CSS</span>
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
          Styling in JSX can combine the flexibility of inline styles with the
          power of reusable class-based styles. Let’s explore how{" "}
          <strong>StyledBox</strong> implements this.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Using Inline Styles</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Inline styles in JSX are defined as objects, with camelCase
          properties. For example:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`style={{ backgroundColor: color }}`}</code>
        </div>

        <h4 className="font-medium">2️⃣ Applying Class Names</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Class-based styles can be applied dynamically using template literals
          or conditional logic, like:
        </p>
        <div className="ml-4 rounded-md p-4">
          <code className="text-sm">{`className={\`base-classes \${dynamic-class}\`}`}</code>
        </div>

        <h4 className="font-medium">3️⃣ Combining Both Approaches</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Combine inline styles and class names for components that need dynamic
          styling and predefined CSS rules.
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

      {/* Pro Tips */}
      <div className="space-y-3">
        <h4 className="font-medium">💡 Pro Tips</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Use inline styles sparingly to avoid hardcoding repetitive values.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Prefer class-based styles for complex designs and responsive
            layouts.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Overusing inline styles, leading to inconsistent designs.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Using invalid CSS property names in inline styles, such as{" "}
            <code>background-color</code> instead of{" "}
            <code>backgroundColor</code>.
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
    "/StyledBox.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/StyledBox.js"],
    activeFile: "/StyledBox.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
