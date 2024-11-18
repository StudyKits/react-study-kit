import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import Sidebar from './Sidebar';
import './tailwind-config.ts';

const App = () => {
  const sections = ['Dashboard', 'Settings', 'Profile', 'Logout'];

  return (
    <div className="flex">
      <Sidebar sections={sections} />
      <div className="p-6">Main Content Here</div>
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useState } from 'react';

type SidebarProps = {
  sections: string[];
};

const Sidebar: React.FC<SidebarProps> = ({ sections }) => {
  // Step 1: Set up state for whether the sidebar is expanded or collapsed

  // Step 2: Add a toggle button to expand/collapse the sidebar

  // Step 3: Render the navigation links dynamically

  return (
    <div className="h-screen bg-gray-800 w-16 transition-all duration-300">
      <button className="text-white p-2 m-2 bg-gray-600 hover:bg-gray-700 rounded">
        Expand
      </button>
      <nav className="mt-4">
        {/* Render the sections here */}
      </nav>
    </div>
  );
};

export default Sidebar;
`;

const testCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Sidebar from './Sidebar';

describe('Sidebar Component', () => {
  const sections = ['Dashboard', 'Settings', 'Profile', 'Logout'];

  test('renders the toggle button and sections', () => {
    render(<Sidebar sections={sections} />);
    expect(screen.getByText('Expand')).toBeInTheDocument();
  });

  test('logs the clicked section to the console', () => {
    console.log = jest.fn();
    render(<Sidebar sections={sections} />);

    fireEvent.click(screen.getByText('D'));
    expect(console.log).toHaveBeenCalledWith('Navigating to: Dashboard');
  });
});
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const sidebarChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true }, // App.tsx is read-only
    "/Sidebar.tsx": { code: challengeCode, readOnly: false },
    "/Sidebar.test.tsx": { code: testCode, readOnly: true },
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
    visibleFiles: ["/Sidebar.tsx"], // User will only interact with Sidebar.tsx
    activeFile: "/Sidebar.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default sidebarChallengeConfiguration;
