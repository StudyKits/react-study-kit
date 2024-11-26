import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import UserDetails from './UserDetails';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-100 to-indigo-200">
      <UserDetails />
    </div>
  );
};

export default App;
`;

const starterCode = `import React from 'react';

// Define a TypeScript interface for a user profile
// Some properties should be optional
interface UserProfile {
  // TODO: Add required properties like id and name
  // TODO: Add optional properties like email and phone
}

const UserDetails: React.FC = () => {
  // Example user profile object
  const user: UserProfile = {
    // TODO: Populate with sample data
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg text-center w-96 border border-gray-200">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">User Details</h2>
      <p className="text-lg text-gray-600 mb-2">
        ID: <span className="text-gray-800">{/* TODO: Display user ID */}</span>
      </p>
      <p className="text-lg text-gray-600 mb-2">
        Name: <span className="text-gray-800">{/* TODO: Display user name */}</span>
      </p>
      {/*
        TODO: Conditionally render optional properties
        like email and phone if they exist
      */}
    </div>
  );
};

export default UserDetails;
`;

const solutionCode = `import React from 'react';

// Define a TypeScript interface for a user profile
interface UserProfile {
  id: number;
  name: string;
  email?: string; // Optional property
  phone?: string; // Optional property
}

const UserDetails: React.FC = () => {
  // Example user profile object
  const user: UserProfile = {
    id: 101,
    name: 'Alice Johnson',
    email: 'alice.johnson@example.com',
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg text-center w-96 border border-gray-200">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">User Details</h2>
      <p className="text-lg text-gray-600 mb-2">
        ID: <span className="text-gray-800">{user.id}</span>
      </p>
      <p className="text-lg text-gray-600 mb-2">
        Name: <span className="text-gray-800">{user.name}</span>
      </p>
      {user.email && (
        <p className="text-lg text-gray-600 mb-2">
          Email: <span className="text-gray-800">{user.email}</span>
        </p>
      )}
      {user.phone && (
        <p className="text-lg text-gray-600">
          Phone: <span className="text-gray-800">{user.phone}</span>
        </p>
      )}
    </div>
  );
};

export default UserDetails;
`;

const testCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import "@testing-library/jest-dom";
import UserDetails from './UserDetails';

describe('UserDetails Component', () => {
  test('renders required user details correctly', () => {
    render(<UserDetails />);

    // Check if ID and name are displayed
    expect(screen.getByText(/ID:/)).toHaveTextContent('ID: 101');
    expect(screen.getByText(/Name:/)).toHaveTextContent('Name: Alice Johnson');
  });

  test('conditionally renders optional properties', () => {
    render(<UserDetails />);

    // Check if email is displayed
    expect(screen.getByText(/Email:/)).toHaveTextContent('Email: alice.johnson@example.com');

    // Ensure phone number is not displayed (optional property not provided)
    expect(screen.queryByText(/Phone:/)).not.toBeInTheDocument();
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
        Your mission: Create a TypeScript interface for a user profile, with
        both required and optional properties. Use it to display user details
        dynamically!
      </p>
      <p>Here&apos;s what you need to do:</p>
      <ul className="ml-6 list-disc">
        <li>
          📄 Define a TypeScript interface with both required and optional
          properties.
        </li>
        <li>📊 Populate a sample user object that matches the interface.</li>
        <li>
          🎨 Render the user&apos;s details, conditionally displaying optional
          properties if they exist.
        </li>
      </ul>
      <details className="mt-4">
        <summary className="cursor-pointer">💡 Need a Hint?</summary>
        <ul className="ml-4 mt-2 list-inside list-disc">
          <li>
            Use <code className="rounded bg-gray-100 px-1">?</code> to mark a
            property as optional in the interface.
          </li>
          <li>
            Use conditional rendering to display optional properties only if
            they exist.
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
      <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-lg border bg-muted p-4">
        <code className="font-mono text-sm">{solutionCode}</code>
      </pre>
    </div>
  );
};

export const challengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/UserDetails.tsx": { code: starterCode, readOnly: false },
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
    visibleFiles: ["/UserDetails.tsx"],
    activeFile: "/UserDetails.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};
