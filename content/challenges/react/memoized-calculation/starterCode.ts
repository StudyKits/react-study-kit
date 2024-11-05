import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import MemoizedCalculation from './MemoizedCalculation';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <MemoizedCalculation />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useState, useMemo } from 'react';

// Step 1: Simulate an expensive calculation (e.g., generating a large array)

const MemoizedCalculation: React.FC = () => {
  const [inputValue, setInputValue] = useState(1);

  // Step 2: Use useMemo to memoize the result of the expensive calculation

  return (
    <div className="flex flex-col items-center space-y-4">
      {/* Step 3: Create an input field to trigger the calculation */}
      <input type="number" className="border p-2 rounded" />

      {/* Step 4: Display the memoized result */}
      <div className="text-lg">Result: {/* Memoized result goes here */}</div>
    </div>
  );
};

export default MemoizedCalculation;
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const memoizedCalculationChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/MemoizedCalculation.tsx": { code: challengeCode, readOnly: false },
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
    visibleFiles: ["/MemoizedCalculation.tsx"],
    activeFile: "/MemoizedCalculation.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default memoizedCalculationChallengeConfiguration;
