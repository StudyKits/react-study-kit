// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import InfoSection from './InfoSection';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-100 to-red-200">
      <InfoSection />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import InfoSection from './InfoSection';

describe('InfoSection Component', () => {
  test('renders grouped information correctly', () => {
    render(<InfoSection />);
    expect(screen.getByText(/React Fragments/)).toBeInTheDocument();
    expect(screen.getByText(/Group elements/)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React from 'react';

const InfoSection = () => {
  return (
    <>
      <h1 className="text-2xl font-bold text-gray-800">React Fragments</h1>
      <p className="text-gray-600">Group elements without extra DOM nodes.</p>
    </>
  );
};

export default InfoSection;
`;

const starterCode = `import React from 'react';

// InfoSection Component
const InfoSection = () => {
  // TODO: Use a fragment to group the heading and paragraph
  return (
    <div>
      {/* Replace this wrapper with a React fragment */}
      <h1 className="text-2xl font-bold text-gray-800">React Fragments</h1>
      <p className="text-gray-600">Group elements without extra DOM nodes.</p>
    </div>
  );
};

export default InfoSection;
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
          Learn how to group multiple child elements using{" "}
          <code>React.Fragment</code> or its shorthand syntax. Create an{" "}
          <strong>InfoSection</strong> component that groups a heading and
          paragraph without adding extra DOM elements.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Simplify DOM structures in components.</li>
          <li>• Avoid unnecessary wrapping elements.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>InfoSection</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Replace the wrapping <code>&lt;div&gt;</code> with a React fragment.
          </li>
          <li>Ensure that both the heading and paragraph are rendered.</li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">React.Fragment</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">JSX Grouping</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/rendering-lists#fragment"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Fragments</span>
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
          React fragments allow you to group multiple elements without adding
          extra nodes to the DOM. Let&apos;s simplify the{" "}
          <strong>InfoSection</strong> component.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Understanding Fragments</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          A fragment is like an invisible wrapper. It groups child elements but
          doesn’t create an actual element in the DOM.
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
            Use fragments to keep your code clean without bloating the DOM.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Shorthand syntax <code>&lt;&gt;</code> is more concise than{" "}
            <code>React.Fragment</code>.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to close fragments properly with <code>&lt;/&gt;</code>.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Adding attributes to fragments, which isn’t supported.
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
    "/InfoSection.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/InfoSection.js"],
    activeFile: "/InfoSection.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
