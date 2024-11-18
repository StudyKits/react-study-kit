import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import TransitionHoverButton from './TransitionHoverButton';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <TransitionHoverButton />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React from 'react';

// Step 1: Create a button element
const TransitionHoverButton: React.FC = () => {
  return (
    <button className="bg-blue-500 text-white px-4 py-2 rounded">
      Hover me!
    </button>
  );
};

export default TransitionHoverButton;
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const transitionHoverButtonChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/TransitionHoverButton.tsx": { code: challengeCode, readOnly: false },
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
    visibleFiles: ["/TransitionHoverButton.tsx"],
    activeFile: "/TransitionHoverButton.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default transitionHoverButtonChallengeConfiguration;
