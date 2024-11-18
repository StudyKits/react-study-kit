import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import Tabs from './Tabs';
import './tailwind-config.ts';

const App = () => {
  const tabs = [
    { title: 'Tab 1', content: 'Content for Tab 1' },
    { title: 'Tab 2', content: 'Content for Tab 2' },
    { title: 'Tab 3', content: 'Content for Tab 3' },
  ];

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Tabs tabs={tabs} />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useState } from 'react';

type Tab = {
  title: string;
  content: string;
};

type TabsProps = {
  tabs: Tab[];
};

const Tabs: React.FC<TabsProps> = ({ tabs }) => {
  // Step 1: Add a state to manage the active tab

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* Step 2: Render the tab buttons */}
      <div className="flex space-x-4 border-b border-gray-300">
        {/* Iterate over tabs and render buttons */}
      </div>
      {/* Step 3: Display the content of the active tab */}
      <div className="mt-4 p-4 bg-white shadow-sm">
        {/* Render the active tab's content here */}
      </div>
    </div>
  );
};

export default Tabs;
`;

const testCode = `import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Tabs from './Tabs';

describe('Tabs Component', () => {
  const tabs = [
    { title: 'Tab 1', content: 'Content for Tab 1' },
    { title: 'Tab 2', content: 'Content for Tab 2' },
    { title: 'Tab 3', content: 'Content for Tab 3' },
  ];

  test('renders tabs with titles and content', () => {
    render(<Tabs tabs={tabs} />);

    tabs.forEach(tab => {
      expect(screen.getByText(tab.title)).toBeInTheDocument();
    });
  });

  test('switches content when tabs are clicked', () => {
    render(<Tabs tabs={tabs} />);

    const tab2Button = screen.getByText('Tab 2');
    fireEvent.click(tab2Button);

    expect(screen.getByText('Content for Tab 2')).toBeInTheDocument();
    expect(screen.queryByText('Content for Tab 1')).not.toBeInTheDocument();
  });
});
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const tabsChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/Tabs.tsx": { code: challengeCode, readOnly: false },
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
    visibleFiles: ["/Tabs.tsx"],
    activeFile: "/Tabs.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default tabsChallengeConfiguration;
