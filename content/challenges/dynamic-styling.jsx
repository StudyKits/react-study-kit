// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import StyledBox from './StyledBox';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-teal-200 space-y-4">
      <StyledBox color="blue" size="large" />
      <StyledBox color="red" size="small" />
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
  test('renders boxes with dynamic styles', () => {
    render(
      <>
        <StyledBox color="blue" size="large" />
        <StyledBox color="red" size="small" />
      </>
    );
    const blueBox = screen.getByText(/Large Blue Box/);
    const redBox = screen.getByText(/Small Red Box/);

    expect(blueBox).toHaveClass('bg-blue-500 w-48 h-48');
    expect(redBox).toHaveClass('bg-red-500 w-24 h-24');
  });
});
`;

const solutionCode = `import React from 'react';

const StyledBox = ({ color, size }) => {
  const colors = {
    blue: 'bg-blue-500',
    red: 'bg-red-500',
    green: 'bg-green-500',
  };

  const sizes = {
    small: 'w-24 h-24',
    large: 'w-48 h-48',
  };

  return (
    <div
      className={\`rounded-lg \${colors[color] || 'bg-gray-500'} \${sizes[size] || 'w-32 h-32'}\`}
      role="alert"
    >
      <p className="text-white font-bold text-center">
        {size.charAt(0).toUpperCase() + size.slice(1)} {color.charAt(0).toUpperCase() + color.slice(1)} Box
      </p>
    </div>
  );
};

export default StyledBox;
`;

const starterCode = `import React from 'react';

// StyledBox Component
const StyledBox = ({ color, size }) => {
  // TODO: Define a colors object to map color names to Tailwind classes
  // TODO: Define a sizes object to map size names to Tailwind width/height classes
  // TODO: Use these objects to dynamically set the className for the div

  return (
    <div className="rounded-lg bg-gray-500 w-32 h-32">
      <p className="text-white font-bold text-center">
        Dynamic Box
      </p>
    </div>
  );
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
          Learn how to use props to dynamically style components. Create a{" "}
          <strong>StyledBox</strong> component that accepts <code>color</code>{" "}
          and <code>size</code> props to change its appearance.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Customizing reusable components with dynamic styles.</li>
          <li>• Making UI elements flexible and theme-friendly.</li>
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
            Define a <code>colors</code> object that maps color names to
            Tailwind classes.
          </li>
          <li>
            Define a <code>sizes</code> object that maps size names to Tailwind
            classes.
          </li>
          <li>
            Use these objects to dynamically set the <code>className</code> for
            the box.
          </li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Props</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Dynamic Styling</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/reference/react-dom/components/common#applying-css-styles"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Applying Styles</span>
          </a>
          <a
            href="https://tailwindcss.com/docs/customizing-colors"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• Tailwind Docs: Customizing Colors</span>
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
          Dynamically applying styles allows you to create highly customizable
          components. Let’s explore how the <strong>StyledBox</strong> component
          works.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Setting Up Styling</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use objects like <code>colors</code> and <code>sizes</code> to map
          prop values to specific Tailwind classes. This approach keeps the
          component reusable and declarative.
        </p>

        <h4 className="font-medium">2️⃣ Applying Dynamic Classes</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Combine the classes from the <code>colors</code> and{" "}
          <code>sizes</code> objects using template literals to create the
          complete className.
        </p>

        <div className="ml-4">
          <pre className="overflow-x-auto whitespace-pre-wrap">
            <code className="text-sm">{solutionCode}</code>
          </pre>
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
            Provide default values in case props are missing or invalid.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Use class objects to keep styling logic organized and readable.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to handle invalid prop values.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Using hardcoded styles instead of dynamic props.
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
