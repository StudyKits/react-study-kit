import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import UserProfile from './UserProfile';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-100 to-blue-200">
      <UserProfile />
    </div>
  );
};

export default App;
`;

const starterCode = `import React from 'react';

// Define a TypeScript interface for the user profile
// TODO: Add properties for name, email, and age
interface UserProfile {
  // Example: name: string;
}

const UserProfile: React.FC = () => {
  // Example user profile object
  const user: UserProfile = {
    // TODO: Populate with sample data
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg text-center w-80 border border-gray-200">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">User Profile</h2>
      <p className="text-lg text-gray-600 mb-2">
        Name: <span className="text-gray-800">{/* TODO: Display user's name */}</span>
      </p>
      <p className="text-lg text-gray-600 mb-2">
        Email: <span className="text-gray-800">{/* TODO: Display user's email */}</span>
      </p>
      <p className="text-lg text-gray-600">
        Age: <span className="text-gray-800">{/* TODO: Display user's age */}</span>
      </p>
    </div>
  );
};

export default UserProfile;
`;

const solutionCode = `import React from 'react';

// Define a TypeScript interface for the user profile
interface UserProfile {
  name: string;
  email: string;
  age: number;
}

const UserProfile: React.FC = () => {
  // Example user profile object
  const user: UserProfile = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    age: 30,
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg text-center w-80 border border-gray-200">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">User Profile</h2>
      <p className="text-lg text-gray-600 mb-2">
        Name: <span className="text-gray-800">{user.name}</span>
      </p>
      <p className="text-lg text-gray-600 mb-2">
        Email: <span className="text-gray-800">{user.email}</span>
      </p>
      <p className="text-lg text-gray-600">
        Age: <span className="text-gray-800">{user.age}</span>
      </p>
    </div>
  );
};

export default UserProfile;
`;

const testCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import "@testing-library/jest-dom";
import UserProfile from './UserProfile';

describe('UserProfile Component', () => {
  test('renders user profile information correctly', () => {
    render(<UserProfile />);

    // Check if the name, email, and age are displayed correctly
    expect(screen.getByText(/Name:/)).toHaveTextContent('Name: John Doe');
    expect(screen.getByText(/Email:/)).toHaveTextContent('Email: john.doe@example.com');
    expect(screen.getByText(/Age:/)).toHaveTextContent('Age: 30');
  });
});
`;

const tailwindCode = `import type { Config } from 'tailwindcss';

const config = {
  content: [],
  theme: {
    extend: {},
  },
  plugins: [],
} satisfies Config;

export default config;
`;

export const Description: React.FC = () => {
  return (
    <div className="space-y-4">
      <p>
        Your mission: Create a React component that displays a user&apos;s
        profile using a TypeScript interface.
      </p>
      <p>Here&apos;s what you need to do:</p>
      <ul className="ml-6 list-disc">
        <li>
          📄 Define a TypeScript interface with fields for name, email, and age.
        </li>
        <li>📊 Create a sample user object that matches the interface.</li>
        <li>🎨 Render the user&apos;s profile information in a neat layout.</li>
      </ul>
      <details className="mt-4">
        <summary className="cursor-pointer">💡 Need a Hint?</summary>
        <ul className="ml-4 mt-2 list-inside list-disc">
          <li>
            Use <code className="rounded bg-gray-100 px-1">interface</code> to
            define the structure of the user object.
          </li>
          <li>
            Make sure your sample user object matches the interface exactly!
          </li>
        </ul>
      </details>
    </div>
  );
};

export const Solutions: React.FC = () => {
  return (
    <div className="space-y-4">
      <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight">
        🎯 Solution Time! 🛠️
      </h3>
      <pre className="rounded-lg border bg-muted p-4">
        <code className="font-mono text-sm">{solutionCode}</code>
      </pre>
    </div>
  );
};

export const challengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/UserProfile.tsx": { code: starterCode, readOnly: false },
    "/App.test.tsx": { code: testCode, readOnly: true },
    "/tailwind-config.ts": { code: tailwindCode, readOnly: true },
  },
  customSetup: {
    dependencies: {
      react: "^18.2.0",
      "react-dom": "^18.2.0",
      "react-scripts": "latest",
      "@testing-library/react": "^14.0.0",
      "@testing-library/jest-dom": "^6.0.0",
      "@testing-library/user-event": "^14.0.0",
      tailwindcss: "^3.3.0",
      typescript: "latest",
    },
  },
  options: {
    visibleFiles: ["/UserProfile.tsx"],
    activeFile: "/UserProfile.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};
