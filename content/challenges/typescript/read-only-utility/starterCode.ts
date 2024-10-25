import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import ProfileComponent from './ProfileComponent';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <ProfileComponent />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React from 'react';

// TODO: Define the UserProfile interface
interface UserProfile {
  username: string;
  email: string;
  age: number;
}

// TODO: Create a ReadonlyUserProfile type using the Readonly utility type
type ReadonlyUserProfile = Readonly<UserProfile>;

const ProfileComponent = () => {
  // TODO: Implement the createProfile function
  function createProfile(): ReadonlyUserProfile {
    const profile = {
      username: "Alice",
      email: "alice@example.com",
      age: 30,
    };

    // Return the readonly profile object
    return profile;
  }

  const userProfile = createProfile();

  // Uncommenting the next line should result in a TypeScript error
  // userProfile.age = 31;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">User Profile</h2>
      <p className="text-lg">Username: {userProfile.username}</p>
      <p className="text-lg">Email: {userProfile.email}</p>
      <p className="text-lg">Age: {userProfile.age}</p>
    </div>
  );
};

export default ProfileComponent;
`;

const testCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import "@testing-library/jest-dom";
import ProfileComponent from './ProfileComponent';

describe('ProfileComponent', () => {
  test('renders user profile correctly', () => {
    render(<ProfileComponent />);

    expect(screen.getByText('Username: Alice')).toBeInTheDocument();
    expect(screen.getByText('Email: alice@example.com')).toBeInTheDocument();
    expect(screen.getByText('Age: 30')).toBeInTheDocument();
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

const readonlyChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": {
      code: appCode,
      readOnly: true,
    },
    "/ProfileComponent.tsx": {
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
    visibleFiles: ["/ProfileComponent.tsx"],
    activeFile: "/ProfileComponent.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default readonlyChallengeConfiguration;
