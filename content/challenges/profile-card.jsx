// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import ProfileCard from './ProfileCard';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-yellow-100 to-orange-200">
      <ProfileCard name="Alex" age={30} location="New York" />
      <ProfileCard name="Taylor" age={25} location="Los Angeles" />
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
  test('renders profile details correctly', () => {
    render(<ProfileCard name="Alex" age={30} location="New York" />);
    expect(screen.getByText(/Alex/)).toBeInTheDocument();
    expect(screen.getByText(/30 years old/)).toBeInTheDocument();
    expect(screen.getByText(/New York/)).toBeInTheDocument();
  });
});
`;

const solutionCode = `import React from 'react';

const ProfileCard = ({ name, age, location }) => {
  return (
    <div className="text-center bg-white p-6 rounded-lg shadow-md border border-gray-300">
      <h1 className="text-xl font-bold text-gray-800">{name}</h1>
      <p className="text-gray-600">{age} years old</p>
      <p className="text-gray-600">Location: {location}</p>
    </div>
  );
};

export default ProfileCard;
`;

const starterCode = `import React from 'react';

// ProfileCard Component
const ProfileCard = ({ name, age, location }) => {
  // TODO: Replace the placeholders with props
  return (
    <div className="text-center bg-white p-6 rounded-lg shadow-md border border-gray-300">
      <h1 className="text-xl font-bold text-gray-800">Your Name</h1>
      <p className="text-gray-600">Your Age</p>
      <p className="text-gray-600">Your Location</p>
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
          Learn how to pass multiple props to a React component. Create a{" "}
          <strong>ProfileCard</strong> component to display a user's name, age,
          and location.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Building user profiles for applications.</li>
          <li>• Creating reusable components for structured data.</li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement the <strong>ProfileCard</strong> component to display:
        </p>
        <div className="ml-6 rounded-md p-4 text-sm">
          <code>Name, Age, and Location</code>
        </div>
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
            <code className="px-1 py-0.5 text-sm">Component Composition</code>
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
          Learn how to pass multiple props into a component and use them to
          display dynamic content.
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
