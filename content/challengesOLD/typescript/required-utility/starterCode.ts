import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import CompleteProfileComponent from './CompleteProfileComponent';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <CompleteProfileComponent />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React from 'react';

// TODO: Define the UserProfile interface with optional properties
interface UserProfile {
  username: string;
  email: string;
  age?: number;
  isAdmin?: boolean;
}

// TODO: Create the CompleteUserProfile type using the Required utility type
type CompleteUserProfile = Required<UserProfile>;

const CompleteProfileComponent = () => {
  // TODO: Implement the createCompleteProfile function
  function createCompleteProfile(profile: UserProfile): CompleteUserProfile {
    return {
      username: profile.username,
      email: profile.email,
      age: profile.age ?? 0, // Default age to 0 if not provided
      isAdmin: profile.isAdmin ?? false, // Default isAdmin to false if not provided
    };
  }

  const partialProfile: UserProfile = {
    username: "Alice",
    email: "alice@example.com",
  };

  const completeProfile = createCompleteProfile(partialProfile);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Complete User Profile</h2>
      <p className="text-lg">Username: {completeProfile.username}</p>
      <p className="text-lg">Email: {completeProfile.email}</p>
      <p className="text-lg">Age: {completeProfile.age}</p>
      <p className="text-lg">Admin: {completeProfile.isAdmin ? "Yes" : "No"}</p>
    </div>
  );
};

export default CompleteProfileComponent;
`;

const testCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import "@testing-library/jest-dom";
import CompleteProfileComponent from './CompleteProfileComponent';

describe('CompleteProfileComponent', () => {
  test('renders complete user profile with default values correctly', () => {
    render(<CompleteProfileComponent />);

    expect(screen.getByText('Username: Alice')).toBeInTheDocument();
    expect(screen.getByText('Email: alice@example.com')).toBeInTheDocument();
    expect(screen.getByText('Age: 0')).toBeInTheDocument();
    expect(screen.getByText('Admin: No')).toBeInTheDocument();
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

const requiredUtilityTypeChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": {
      code: appCode,
      readOnly: true,
    },
    "/CompleteProfileComponent.tsx": {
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
    visibleFiles: ["/CompleteProfileComponent.tsx"],
    activeFile: "/CompleteProfileComponent.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default requiredUtilityTypeChallengeConfiguration;
