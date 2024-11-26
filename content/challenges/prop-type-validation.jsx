// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import MessageCard from './MessageCard';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-100 to-purple-200 space-y-4">
      <MessageCard title="Hello World" content="This is a sample message." />
      <MessageCard title="React Props" content="PropTypes help validate props." />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import MessageCard from './MessageCard';

describe('MessageCard Component', () => {
  test('renders the component with valid props', () => {
    const { getByText } = render(
      <MessageCard title="Test Title" content="Test Content" />
    );
    expect(getByText(/Test Title/)).toBeInTheDocument();
    expect(getByText(/Test Content/)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React from 'react';
import PropTypes from 'prop-types';

const MessageCard = ({ title, content }) => {
  return (
    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-300">
      <h2 className="text-lg font-bold text-gray-800">{title}</h2>
      <p className="text-sm text-gray-600">{content}</p>
    </div>
  );
};

MessageCard.propTypes = {
  title: PropTypes.string.isRequired,
  content: PropTypes.string.isRequired,
};

export default MessageCard;
`;

const starterCode = `import React from 'react';
import PropTypes from 'prop-types';

// MessageCard Component
const MessageCard = ({ title, content }) => {
  // TODO: Add PropTypes validation for title and content props
  return (
    <div className="p-4 bg-white rounded-lg shadow-md border border-gray-300">
      <h2 className="text-lg font-bold text-gray-800">{title}</h2>
      <p className="text-sm text-gray-600">{content}</p>
    </div>
  );
};

// TODO: Use PropTypes to validate that title and content are required strings

export default MessageCard;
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
          Learn how to validate props using <code>PropTypes</code>. Create a{" "}
          <strong>MessageCard</strong> component that ensures <code>title</code>{" "}
          and <code>content</code> props are always strings and required.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>
            • Debugging components during development by catching invalid props
            early.
          </li>
          <li>• Ensuring proper data types for consistent UI behavior.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Update the <strong>MessageCard</strong> component to:
        </p>
        <ul className="ml-6 list-disc space-y-1 text-sm text-muted-foreground">
          <li>
            Validate that <code>title</code> and <code>content</code> are both
            required and of type <code>string</code>.
          </li>
          <li>
            Display the <code>title</code> as a heading and the{" "}
            <code>content</code> as a paragraph.
          </li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">PropTypes</code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="px-1 py-0.5 text-sm">Component Props</code>
          </div>
        </div>
      </div>

      {/* Resources */}
      <div>
        <h3 className="mb-2 font-medium">📚 Resources</h3>
        <div className="ml-6 space-y-2">
          <a
            href="https://reactjs.org/docs/typechecking-with-proptypes.html"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
          >
            <span>• React Docs: Typechecking with PropTypes</span>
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
          Prop validation ensures your components receive the correct data types
          and helps prevent runtime errors. Let’s explore how the{" "}
          <strong>MessageCard</strong> component works.
        </p>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <h4 className="font-medium">1️⃣ Adding PropTypes</h4>
        <p className="ml-4 text-sm text-muted-foreground">
          Use <code>PropTypes</code> to specify that <code>title</code> and{" "}
          <code>content</code> are strings and required. If these props are
          missing or of the wrong type, a warning is displayed in the console
          during development.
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
            Use PropTypes during development to debug and validate props.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-yellow-500">•</span>
            Remove PropTypes in production builds to optimize performance.
          </li>
        </ul>
      </div>

      {/* Common Mistakes */}
      <div className="space-y-3">
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Forgetting to mark required props, leading to unexpected behavior.
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-500">•</span>
            Using PropTypes in production, which can slightly degrade
            performance.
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
    "/MessageCard.js": { code: starterCode, readOnly: false },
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
      "prop-types": "^15.8.1",
      tailwindcss: "^3.3.0",
    },
  },
  options: {
    visibleFiles: ["/MessageCard.js"],
    activeFile: "/MessageCard.js",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
