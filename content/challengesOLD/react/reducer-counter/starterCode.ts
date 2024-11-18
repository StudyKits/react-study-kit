import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import ReducerCounter from './ReducerCounter';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <ReducerCounter />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useReducer } from 'react';

// Step 1: Define the shape of the state (counter)
// The state will have a 'count' property

// Step 2: Define the actions (increment, decrement, reset)
// Each action will have a 'type' field to specify which action to perform

// Step 3: Create a reducer function to handle state changes based on the action

// Step 4: Use useReducer in the ReducerCounter component to manage the counter state

// Step 5: Implement buttons to dispatch actions for increment, decrement, and reset

const ReducerCounter: React.FC = () => {
  // Step 4: Use useReducer here

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      {/* Display the count */}
      <div className="text-4xl font-bold">
        {/* Step 5: Show the current count */}
      </div>

      <div className="space-x-4">
        <button onClick={() => { /* Increment action */ }}>
          Increment
        </button>
        <button onClick={() => { /* Decrement action */ }}>
          Decrement
        </button>
        <button onClick={() => { /* Reset action */ }}>
          Reset
        </button>
      </div>
    </div>
  );
};

export default ReducerCounter;
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const reducerCounterChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/ReducerCounter.tsx": { code: challengeCode, readOnly: false },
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
    visibleFiles: ["/ReducerCounter.tsx"],
    activeFile: "/ReducerCounter.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default reducerCounterChallengeConfiguration;
