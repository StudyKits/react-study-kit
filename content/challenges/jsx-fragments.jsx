// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import ProfileCard from './ProfileCard';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-100 to-blue-200">
      <ProfileCard name="Jane Doe" bio="A passionate React developer." />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ProfileCard from './ProfileCard';

describe('ProfileCard Component', () => {
  test('renders profile information without adding unnecessary DOM elements', () => {
    const { container } = render(
      <ProfileCard name="Jane Doe" bio="A passionate React developer." />
    );
    expect(screen.getByText(/Jane Doe/)).toBeInTheDocument();
    expect(screen.getByText(/A passionate React developer./)).toBeInTheDocument();
    expect(container.firstChild.childNodes.length).toBe(2); // Ensure no extra wrappers
  });
});
`;

const solutionCode = `import React from 'react';

const ProfileCard = ({ name, bio }) => {
  return (
    <>
      <h1 className="text-xl font-bold text-gray-800">{name}</h1>
      <p className="text-sm text-gray-600">{bio}</p>
    </>
  );
};

export default ProfileCard;
`;

const starterCode = `import React from 'react';

// ProfileCard Component
const ProfileCard = ({ name, bio }) => {
  // TODO: Use a JSX fragment to group the name and bio elements
  return (
    <div>
      <h1 className="text-xl font-bold text-gray-800">{name}</h1>
      <p className="text-sm text-gray-600">{bio}</p>
    </div>
  );
};

export default ProfileCard;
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
          Learn how to use React fragments to group multiple JSX elements
          without adding unnecessary wrapper nodes. Create a{" "}
          <strong>ProfileCard</strong> component to display a name and bio.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Keeping the DOM tree clean and minimal for performance.</li>
          <li>• Avoiding unnecessary div wrappers in layouts.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>ProfileCard</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Use a JSX fragment to group the <code>h1</code> and <code>p</code>{" "}
            elements.
          </li>
          <li>Remove the unnecessary wrapper div.</li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">JSX Fragments</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">DOM Optimization</code>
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
          JSX fragments allow grouping multiple elements without adding
          unnecessary DOM nodes. Let’s break down how{" "}
          <strong>ProfileCard</strong> uses fragments.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ What are Fragments?</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Fragments are lightweight wrappers that allow you to group multiple
          elements without adding extra nodes to the DOM.
        </p>

        <h4 className="font-medium">2️⃣ Why Use Fragments?</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          They help reduce unnecessary DOM nesting, which improves performance
          and readability. For example, instead of wrapping elements in a{" "}
          <code>div</code>, you can use a fragment.
        </p>

        <h4 className="font-medium">3️⃣ Syntax</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Fragments can be written as <code>&lt;&gt;&lt;/&gt;</code> (short
          syntax) or <code>&lt;React.Fragment&gt;&lt;/React.Fragment&gt;</code>.
          Both are interchangeable.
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
            Use fragments to clean up component layouts.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Combine fragments with dynamic props for reusable components.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Adding unnecessary fragments when they’re not required (e.g., single
            elements).
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Confusing fragments with empty strings, which are invalid JSX.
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
    "/ProfileCard.js": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/ProfileCard.js"],
    activeFile: "/ProfileCard.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
