import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import BasicUserInfoComponent from './BasicUserInfoComponent';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <BasicUserInfoComponent />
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
  isAdmin: boolean;
}

// TODO: Create a BasicUserInfo type using the Pick utility type
type BasicUserInfo = Pick<UserProfile, 'username' | 'email'>;

const BasicUserInfoComponent = () => {
  // TODO: Implement the getBasicUserInfo function
  function getBasicUserInfo(user: UserProfile): BasicUserInfo {
    return {
      username: user.username,
      email: user.email,
    };
  }

  const userProfile: UserProfile = {
    username: "Alice",
    email: "alice@example.com",
    age: 30,
    isAdmin: true,
  };

  const basicInfo = getBasicUserInfo(userProfile);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Basic User Info</h2>
      <p className="text-lg">Username: {basicInfo.username}</p>
      <p className="text-lg">Email: {basicInfo.email}</p>
    </div>
  );
};

export default BasicUserInfoComponent;
`;

const testCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import "@testing-library/jest-dom";
import BasicUserInfoComponent from './BasicUserInfoComponent';

describe('BasicUserInfoComponent', () => {
  test('renders basic user information correctly', () => {
    render(<BasicUserInfoComponent />);

    expect(screen.getByText('Username: Alice')).toBeInTheDocument();
    expect(screen.getByText('Email: alice@example.com')).toBeInTheDocument();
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

const pickUtilityTypeChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": {
      code: appCode,
      readOnly: true,
    },
    "/BasicUserInfoComponent.tsx": {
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
    visibleFiles: ["/BasicUserInfoComponent.tsx"],
    activeFile: "/BasicUserInfoComponent.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default pickUtilityTypeChallengeConfiguration;
