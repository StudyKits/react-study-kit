import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import FocusableInput from './FocusableInput';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <FocusableInput />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useRef } from 'react';

const FocusableInput: React.FC = () => {
  // Step 1: Create a reference for the input element using useRef

  // Step 2: Implement the handleFocus function to focus the input element

  return (
    <div className="flex flex-col items-center space-y-4">
      {/* Step 3: Apply the ref to the input element */}
      <input type="text" className="border p-2 rounded" placeholder="Click the button to focus" />
      
      <button className="bg-blue-500 text-white px-4 py-2 rounded">
        Focus Input
      </button>
    </div>
  );
};

export default FocusableInput;
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const focusableInputChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/FocusableInput.tsx": { code: challengeCode, readOnly: false },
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
    visibleFiles: ["/FocusableInput.tsx"],
    activeFile: "/FocusableInput.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default focusableInputChallengeConfiguration;
