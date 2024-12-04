// ============================================================================
// Code Snippets
// ============================================================================

const appCode = `import React from 'react';
import UserProfile from './UserProfile';

const App = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200">
      <UserProfile name="Alex" age={30} isPremiumUser={true} />
      <UserProfile name="Taylor" age={25} isPremiumUser={false} />
    </div>
  );
};

export default App;
`;

const appTestCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import UserProfile from './UserProfile';

describe('UserProfile Component', () => {
  test('renders user details correctly', () => {
    render(<UserProfile name="Alex" age={30} isPremiumUser={true} />);
    expect(screen.getByText(/Alex/)).toBeInTheDocument();
    expect(screen.getByText(/30 years old/)).toBeInTheDocument();
    expect(screen.getByText(/Premium User/)).toBeInTheDocument();
  });

  test('renders non-premium user details correctly', () => {
    render(<UserProfile name="Taylor" age={25} isPremiumUser={false} />);
    expect(screen.getByText(/Taylor/)).toBeInTheDocument();
    expect(screen.getByText(/25 years old/)).toBeInTheDocument();
    expect(screen.queryByText(/Premium User/)).not.toBeInTheDocument();
  });
});
`;

const solutionCode = `import React from 'react';

// Define the prop types using a TypeScript interface
interface UserProfileProps {
  name: string;
  age: number;
  isPremiumUser: boolean;
}

function UserProfile({ name, age, isPremiumUser }: UserProfileProps) {
  return (
    <div className="p-4 bg-white rounded shadow-md border border-gray-300">
      <h1 className="text-lg font-bold text-gray-800">{name}</h1>
      <p className="text-gray-600">{age} years old</p>
      {isPremiumUser && <p className="text-green-500 font-medium">Premium User</p>}
    </div>
  );
}

export default UserProfile;
`;

const starterCode = `import React from 'react';

// TODO: Define the prop types using a TypeScript interface
function UserProfile({ name, age, isPremiumUser }) {
  return (
    <div className="p-4 bg-white rounded shadow-md border border-gray-300">
      <h1 className="text-lg font-bold text-gray-800">User Name</h1>
      <p className="text-gray-600">User Age</p>
      <p className="text-green-500 font-medium">User Status</p>
    </div>
  );
}

export default UserProfile;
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
          Learn how to define and validate prop types in React using TypeScript.
          This challenge focuses on ensuring proper data structure and type
          safety when passing props to a component.
        </p>
      </div>

      {/* Real World Applications */}
      <div>
        <h3 className="mb-2 font-medium">🌐 Real World Uses</h3>
        <ul className="ml-6 space-y-2 text-muted-foreground">
          <li>• Prevent runtime errors by enforcing strict typing.</li>
          <li>
            • Simplify debugging and improve developer experience with
            IntelliSense support.
          </li>
          <li>
            • Maintain clean, predictable components for complex applications.
          </li>
        </ul>
      </div>

      {/* Core Functionality */}
      <div>
        <h3 className="mb-2 font-medium">🎯 Your Task</h3>
        <p className="ml-6 text-sm text-muted-foreground">
          Implement a <strong>UserProfile</strong> component to accept the
          following props:
        </p>
        <ul className="ml-6 list-disc">
          <li>
            <code>name</code>: A string for the user&apos;s name.
          </li>
          <li>
            <code>age</code>: A number representing the user&apos;s age.
          </li>
          <li>
            <code>isPremiumUser</code>: A boolean indicating premium status.
          </li>
        </ul>
      </div>

      {/* Key Concepts */}
      <div>
        <h3 className="mb-2 font-medium">💡 Key Concepts</h3>
        <div className="ml-6 grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              TypeScript Interfaces
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              React Components
            </code>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600">•</span>
            <code className="rounded bg-muted px-1 py-0.5 text-sm">
              Props Validation
            </code>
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
          Learn how to define a TypeScript interface to validate props in React
          components. This ensures stricter type checking during development.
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

      {/* Common Mistakes */}
      <div>
        <h4 className="font-medium">⚠️ Common Mistakes</h4>
        <ul className="ml-4 list-disc text-muted-foreground">
          <li>• Forgetting to define all required props in the interface.</li>
          <li>• Passing incorrect types for props in the parent component.</li>
          <li>• Using default values without updating the prop types.</li>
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
    "/UserProfile.tsx": { code: starterCode, readOnly: false },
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
      typescript: "^5.0.0",
    },
  },
  options: {
    visibleFiles: ["/UserProfile.tsx"],
    activeFile: "/UserProfile.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react",
};
