// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import InfoBox from './InfoBox';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-blue-200">
      <InfoBox />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import InfoBox from './InfoBox';

describe('InfoBox Component', () => {
  test('renders informational content with comments in JSX', () => {
    render(<InfoBox />);
    expect(screen.getByText(/React Comments/)).toBeInTheDocument();
    expect(screen.getByText(/Comments help explain your code/)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React from 'react';

const InfoBox = () => {
  return (
    <div className="p-6 bg-white rounded-lg shadow-md border border-gray-300 text-center">
      {/* Main Title */}
      <h1 className="text-xl font-bold text-gray-800">React Comments</h1>
      {/* Informational Content */}
      <p className="text-sm text-gray-600">
        {/* Inline Comment */}
        Comments help explain your code for future developers (or yourself).
      </p>
    </div>
  );
};

export default InfoBox;
`;

const starterCode = `import React from 'react';

// InfoBox Component
const InfoBox = () => {
  // TODO: Add comments to explain the JSX structure and purpose
  return (
    <div className="p-6 bg-white rounded-lg shadow-md border border-gray-300 text-center">
      <h1 className="text-xl font-bold text-gray-800">React Comments</h1>
      <p className="text-sm text-gray-600">
        Comments help explain your code for future developers (or yourself).
      </p>
    </div>
  );
};

export default InfoBox;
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
          Learn how to add comments in JSX to explain and document your code
          effectively. Update the <strong>InfoBox</strong> component with
          helpful comments in the JSX structure.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Documenting complex components for better collaboration.</li>
          <li>
            • Adding inline explanations for conditional rendering or
            logic-heavy code.
          </li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>InfoBox</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Add meaningful comments to explain each part of the JSX structure.
          </li>
          <li>
            Use block comments for sections and inline comments for specific
            elements.
          </li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">JSX Comments</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Inline Documentation</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://react.dev/learn/writing-comments-in-jsx"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Writing Comments in JSX</span>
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
          Comments in JSX allow developers to document their code for better
          understanding and maintainability. Let’s break down how{" "}
          <strong>InfoBox</strong> uses comments effectively.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Adding Block Comments</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use block comments <code>{`{/* Comment */}`}</code> for entire
          sections of JSX to explain their purpose. For example, adding a
          comment for the main title block helps clarify its role.
        </p>

        <h4 className="font-medium">2️⃣ Using Inline Comments</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Inline comments are placed next to specific elements to explain their
          purpose or logic. They are great for describing individual components
          or lines of code.
        </p>

        <h4 className="font-medium">3️⃣ Maintain Clean Code</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Ensure comments are concise and relevant. Avoid over-commenting, which
          can clutter the code and reduce readability.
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
            Write comments to explain why a code block exists, not just what it
            does.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Keep comments up-to-date as the code evolves to avoid confusion.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Using incorrect comment syntax, such as{" "}
            <code>{`<!-- HTML Comments -->`}</code>, which will break JSX.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Overusing comments to describe obvious code, leading to clutter.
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
    "/InfoBox.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/InfoBox.js"],
    activeFile: "/InfoBox.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
