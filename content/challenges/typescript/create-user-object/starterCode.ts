import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import UserComponent from './UserComponent';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <UserComponent />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React from 'react';

// TODO: Define the User type with properties: id, name, and isAdmin

const UserComponent = () => {
  // TODO: Implement the createUser function that returns an object of the User type

  // Use your createUser function to create the test user
  const testUser = createUser({ id: 1, name: "Alice", isAdmin: true });

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">User Info</h2>
      <p className="text-lg">ID: {testUser.id}</p>
      <p className="text-lg">Name: {testUser.name}</p>
      <p className="text-lg">Is Admin: {testUser.isAdmin ? "Yes" : "No"}</p>
    </div>
  );
};

export default UserComponent;
`;

const testCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import "@testing-library/jest-dom";
import UserComponent from './UserComponent';

describe('UserComponent', () => {
  test('renders user info correctly with the correct data', () => {
    render(<UserComponent />);

    // Testing for the specific values that should be returned by createUser
    expect(screen.getByText('User Info')).toBeInTheDocument();
    expect(screen.getByText('ID: 1')).toBeInTheDocument();
    expect(screen.getByText('Name: Alice')).toBeInTheDocument();
    expect(screen.getByText('Is Admin: Yes')).toBeInTheDocument();
  });
});
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = {
  content: [],
  theme: {
    extend: {},
  },
  plugins: [],
} satisfies Config

export default config;
`;

const typeScriptChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": {
      code: appCode,
      readOnly: true,
    },
    "/UserComponent.tsx": {
      code: challengeCode,
      readOnly: false,
    },
    "/App.test.tsx": {
      code: testCode,
      readOnly: true,
    },
    "/tailwind-config.ts": {
      code: tailwindCode,
      readOnly: true,
    },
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
    visibleFiles: ["/UserComponent.tsx"],
    activeFile: "/UserComponent.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default typeScriptChallengeConfiguration;
