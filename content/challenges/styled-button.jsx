// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import StyledButton from './StyledButton';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-purple-200 space-y-4">
      <StyledButton>Click Me!</StyledButton>
      <StyledButton>Submit</StyledButton>
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import StyledButton from './StyledButton';

describe('StyledButton Component', () => {
  test('renders button with text', () => {
    render(<StyledButton>Click Me!</StyledButton>);
    expect(screen.getByText(/Click Me!/)).toBeInTheDocument();
  });

  test('applies styles correctly', () => {
    render(<StyledButton>Styled Button</StyledButton>);
    const button = screen.getByText(/Styled Button/);
    expect(button).toHaveClass('bg-blue-500 hover:bg-blue-600 text-white');
  });
});
`;

const solutionCode = `import React from 'react';

const StyledButton = ({ children }) => {
  return (
    <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow-md transition duration-300">
      {children}
    </button>
  );
};

export default StyledButton;
`;

const starterCode = `import React from 'react';

// StyledButton Component
const StyledButton = ({ children }) => {
  // TODO: Add styles to make this a beautiful button
  return <button>{children}</button>;
};

export default StyledButton;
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
          Learn how to style React components using the <code>className</code>{" "}
          prop. Create a <strong>StyledButton</strong> component with hover
          effects and dynamic text.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Creating reusable UI components.</li>
          <li>• Applying dynamic styles using libraries like Tailwind CSS.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>StyledButton</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Accept a <code>children</code> prop to display button text.
          </li>
          <li>Style the button with hover effects and rounded corners.</li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">className</code>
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
            href="https://tailwindcss.com/docs/hover-focus-and-other-states"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• Tailwind Docs: Hover and Focus States</span>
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
          Learn how to use the <code>className</code> prop to apply styles in
          React. Let&apos;s walk through building the StyledButton component.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Adding Styles</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use Tailwind CSS classes to add padding, background color, rounded
          corners, hover effects, and transitions.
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
            Use <code>className</code> to create reusable styles without writing
            custom CSS.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Tailwind classes allow quick iteration on designs with consistent
            styles.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to include Tailwind CSS setup in your project.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Overwriting styles unintentionally by adding conflicting classes.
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
    "/StyledButton.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/StyledButton.js"],
    activeFile: "/StyledButton.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
