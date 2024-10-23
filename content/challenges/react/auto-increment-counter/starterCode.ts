import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import AutoIncrementCounter from './AutoIncrementCounter';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <AutoIncrementCounter />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useState, useEffect } from 'react';

const AutoIncrementCounter: React.FC = () => {
  // Step 1: Track the counter value using useState

  // Step 2: Use useEffect to set up an interval for auto-incrementing the counter

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="text-4xl font-bold">
        Count: {/* Step 3: Display the current count */}
      </div>
    </div>
  );
};

export default AutoIncrementCounter;
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const autoIncrementCounterChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/AutoIncrementCounter.tsx": { code: challengeCode, readOnly: false },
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
    visibleFiles: ["/AutoIncrementCounter.tsx"],
    activeFile: "/AutoIncrementCounter.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default autoIncrementCounterChallengeConfiguration;
