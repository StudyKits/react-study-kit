import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import StarRating from './StarRating';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <StarRating />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useState } from 'react';

type StarRatingProps = {
  totalStars?: number;
};

const StarRating: React.FC<StarRatingProps> = ({ totalStars = 5 }) => {
  // Step 1: Track the selected rating using useState

  return (
    <div className="flex items-center">
      {/* Step 2: Render the stars dynamically and handle clicks */}
      {/* Step 3: Highlight the stars based on the rating */}
      
      <span className="ml-4 text-lg font-semibold">{/* Step 4: Display the rating */}</span>
    </div>
  );
};

export default StarRating;
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const starRatingChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/StarRating.tsx": { code: challengeCode, readOnly: false },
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
    visibleFiles: ["/StarRating.tsx"],
    activeFile: "/StarRating.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default starRatingChallengeConfiguration;
