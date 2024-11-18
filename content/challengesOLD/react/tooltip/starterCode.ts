import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import Tooltip from './Tooltip';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Tooltip message="This is a tooltip">
        Hover or focus on me!
      </Tooltip>
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useState } from 'react';

type TooltipProps = {
  message: string;
};

const Tooltip: React.FC<TooltipProps> = ({ message, children }) => {
  // Step 1: Track whether the tooltip is visible using useState

  return (
    <div className="relative inline-block">
      {/* Step 2: Render the target element and show the tooltip on hover/focus */}

      {/* Step 3: Conditionally render the tooltip */}
    </div>
  );
};

export default Tooltip;
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const tooltipChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/Tooltip.tsx": { code: challengeCode, readOnly: false },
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
    visibleFiles: ["/Tooltip.tsx"],
    activeFile: "/Tooltip.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default tooltipChallengeConfiguration;
