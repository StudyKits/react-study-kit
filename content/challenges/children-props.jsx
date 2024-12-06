// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import Container from './Container';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-100 to-red-200 space-y-4">
      <Container>
        <h1 className="text-lg font-bold">Hello, React!</h1>
      </Container>
      <Container>
        <p className="text-sm text-gray-600">This is a paragraph inside the Container component.</p>
      </Container>
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Container from './Container';

describe('Container Component', () => {
  test('renders children content', () => {
    render(
      <Container>
        <p>Test Content</p>
      </Container>
    );
    expect(screen.getByText(/Test Content/)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React from 'react';

const Container = ({ children }) => {
  return (
    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-300">
      {children}
    </div>
  );
};

export default Container;
`;

const starterCode = `import React from 'react';

// Container Component
const Container = ({ children }) => {
  // TODO: Render the children inside a styled div
  return <div></div>;
};

export default Container;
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
          Learn how to use the <code>children</code> prop to create flexible and
          reusable components. Create a <strong>Container</strong> component
          that renders any content passed to it as children.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Creating wrapper components for consistent styling.</li>
          <li>
            • Designing layout components that can contain dynamic content.
          </li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>Container</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Accept a <code>children</code> prop.
          </li>
          <li>
            Render the <code>children</code> inside a styled <code>div</code>.
          </li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">children Prop</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Reusable Components</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Passing JSX as Children</span>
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
          The <code>children</code> prop is a special prop in React that allows
          you to pass JSX or other React components as content for a component.
          Let’s explore how <strong>Container</strong> works.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Using the children Prop</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          The <code>children</code> prop automatically contains the content
          passed between the opening and closing tags of a component. You can
          render this prop wherever needed inside your component.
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
            Use <code>children</code> for components that wrap or decorate other
            components.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Combine <code>children</code> with props like <code>style</code> or{" "}
            <code>className</code> for flexible layouts.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to render the <code>children</code> prop inside the
            component.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Overcomplicating children usage with unnecessary wrappers.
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
    "/Container.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/Container.js", "/App.js"],
    activeFile: "/Container.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
