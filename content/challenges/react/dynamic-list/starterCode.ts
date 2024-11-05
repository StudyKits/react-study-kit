import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import DynamicList from './DynamicList';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <DynamicList />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useState } from 'react';

type DynamicListProps = {};

const DynamicList: React.FC<DynamicListProps> = () => {
  // Step 1: Track the list of items and the input value with useState

  return (
    <div className="p-4">
      {/* Step 2: Add an input field to type new items and a button to add them */}
      
      {/* Step 3: Render the list of items with remove buttons */}
    </div>
  );
};

export default DynamicList;
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const dynamicListChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/DynamicList.tsx": { code: challengeCode, readOnly: false },
    "/tailwind-config.ts": { code: tailwindCode, readOnly: true },
  },
  customSetup: {
    dependencies: {
      react: "^18.2.0",
      "react-dom": "^18.2.0",
      "react-scripts": "latest",
      tailwindcss: "^3.3.0",
      typescript: "latest",
    },
  },
  options: {
    visibleFiles: ["/DynamicList.tsx"],
    activeFile: "/DynamicList.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default dynamicListChallengeConfiguration;
