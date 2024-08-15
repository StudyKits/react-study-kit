import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import SettingsComponent from './SettingsComponent';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <SettingsComponent />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React from 'react';

// TODO: Define the UserSettings interface
interface UserSettings {
  theme: string;
  notifications: boolean;
  privacyMode: boolean;
}

// TODO: Create the updateSettings function using the Partial utility type
function updateSettings(settings: UserSettings, updates: Partial<UserSettings>): UserSettings {
  return {
    ...settings,
    ...updates,
  };
}

const SettingsComponent = () => {
  const initialSettings: UserSettings = {
    theme: "light",
    notifications: true,
    privacyMode: false,
  };

  const updatedSettings = updateSettings(initialSettings, { theme: "dark", privacyMode: true });

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">User Settings</h2>
      <p className="text-lg">Theme: {updatedSettings.theme}</p>
      <p className="text-lg">Notifications: {updatedSettings.notifications ? "Enabled" : "Disabled"}</p>
      <p className="text-lg">Privacy Mode: {updatedSettings.privacyMode ? "Enabled" : "Disabled"}</p>
    </div>
  );
};

export default SettingsComponent;
`;

const testCode = `import React from 'react';
import { render, screen } from '@testing-library/react';
import "@testing-library/jest-dom";
import SettingsComponent from './SettingsComponent';

describe('SettingsComponent', () => {
  test('renders updated settings correctly', () => {
    render(<SettingsComponent />);

    expect(screen.getByText('Theme: dark')).toBeInTheDocument();
    expect(screen.getByText('Notifications: Enabled')).toBeInTheDocument();
    expect(screen.getByText('Privacy Mode: Enabled')).toBeInTheDocument();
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

const partialUtilityTypeChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": {
      code: appCode,
      readOnly: true,
    },
    "/SettingsComponent.tsx": {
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
    visibleFiles: ["/SettingsComponent.tsx"],
    activeFile: "/SettingsComponent.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default partialUtilityTypeChallengeConfiguration;
