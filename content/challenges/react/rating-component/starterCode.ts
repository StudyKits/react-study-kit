import { ChallengeConfiguration } from "@/lib/types";

const appCode = `import React from 'react';
import RatingComponent from './RatingComponent';
import './tailwind-config.ts';

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <RatingComponent />
    </div>
  );
};

export default App;
`;

const challengeCode = `import React, { useState } from 'react';

const RatingComponent: React.FC = () => {
  const [rating, setRating] = useState(0);

  // Step 1: Create a function to handle rating changes

  return (
    <div className="flex space-x-2">
      {/* Step 2: Render the stars */}
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={() => {/* Handle the star click here */}}
          className="text-2xl"
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default RatingComponent;
`;

const tailwindCode = `import type { Config } from 'tailwindcss'

const config = { content: [], theme: { extend: {}, }, plugins: [], } satisfies Config

export default config;
`;

const ratingComponentChallengeConfiguration: ChallengeConfiguration = {
  files: {
    "/App.tsx": { code: appCode, readOnly: true },
    "/RatingComponent.tsx": { code: challengeCode, readOnly: false },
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
    visibleFiles: ["/RatingComponent.tsx"],
    activeFile: "/RatingComponent.tsx",
    externalResources: ["https://cdn.tailwindcss.com"],
  },
  template: "react-ts",
};

export default ratingComponentChallengeConfiguration;
