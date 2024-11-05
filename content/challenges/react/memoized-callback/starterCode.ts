import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import MemoizedCallback from './MemoizedCallback';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <MemoizedCallback />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useState, useCallback } from 'react';

const MemoizedCallback: React.FC = () => {
  const [count, setCount] = useState(0);

  // Step 1: Create a memoized event handler using useCallback
  
  return (
    <div className="flex flex-col items-center space-y-4">
      {/* Step 2: Display the count */}
      <div className="text-lg">
        {/* Count goes here */}
      </div>

      {/* Step 3: Implement the button that triggers the event handler */}
      <button className="bg-blue-500 text-white px-4 py-2 rounded">
        Increment
      </button>
    </div>
  );
};

export default MemoizedCallback;
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const memoizedCallbackChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/MemoizedCallback.tsx": { code: challengeCode, readOnly: false },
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
    visibleFiles: ["/MemoizedCallback.tsx"],
    activeFile: "/MemoizedCallback.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default memoizedCallbackChallengeConfiguration;
