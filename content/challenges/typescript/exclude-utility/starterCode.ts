import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import RoleAssignmentComponent from './RoleAssignmentComponent';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <RoleAssignmentComponent />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React from 'react';

// TODO: Define the Roles union type
type Roles = 'admin' | 'editor' | 'viewer' | 'guest';

// TODO: Create the NonAdminRoles type using the Exclude utility type
type NonAdminRoles = Exclude<Roles, 'admin'>;

const RoleAssignmentComponent = () => {
  // TODO: Implement the assignRole function
  function assignRole(role: NonAdminRoles): string {
    return \`Role assigned: \${role}\`;
  }

  const assignedRole = assignRole('editor');
  // Uncommenting the next line should result in a TypeScript error
  // const invalidAssignment = assignRole('admin');

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Role Assignment</h2>
      <p className="text-lg">{assignedRole}</p>
    </div>
  );
};

export default RoleAssignmentComponent;
`;

const testCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import "@testing-library/jest-dom";
import RoleAssignmentComponent from './RoleAssignmentComponent';

describe('RoleAssignmentComponent', () => {
  test('renders assigned role correctly', () => {
    render(<RoleAssignmentComponent />);

    expect(screen.getByText('Role assigned: editor')).toBeInTheDocument();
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

const excludeUtilityTypeChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": {
      code: appCode,
      readOnly: true,
    },
    "/RoleAssignmentComponent.tsx": {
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
    visibleFiles: ["/RoleAssignmentComponent.tsx"],
    activeFile: "/RoleAssignmentComponent.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default excludeUtilityTypeChallengeConfiguration;
